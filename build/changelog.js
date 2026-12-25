/*jshint node:true */

/*
 * Adds the entries for a new version to the top of changelog.md, generated from
 * the subjects of the commits since the previous version.
 * Used by .github/workflows/release.yml
 *
 *   node build/changelog.js <previous version> <new version>
 *
 * "Core: Fix something (#123)" becomes "Fix something [#123](link)" below "## Core".
 * - Build and Chore commits are left out.
 * - Commits without a "Component: " prefix go below "## Core" if they came from
 *   a pull request, and are left out otherwise.
 * - If changelog.md already has entries for the new version, e.g. written by
 *   hand before releasing, nothing is changed.
 */

"use strict";

var fs = require( "fs" ),
	execFileSync = require( "child_process" ).execFileSync,

	file = "changelog.md",
	prevVersion = process.argv[ 2 ],
	newVersion = process.argv[ 3 ],
	repoUrl = require( "../package.json" ).bugs.url.replace( /\/issues\/?$/, "" ),

	// The headings to use for the components of commit messages, in the order
	// they are listed. Other components are listed after these, as they are.
	headings = {
		core: "Core",
		additional: "Additional",
		additionals: "Additional",
		localization: "Localisation",
		localisation: "Localisation",
		demo: "Demo",
		demos: "Demo",
		test: "Tests",
		tests: "Tests"
	},
	ignored = [ "build", "chore" ],

	sections = {},
	skipped = [],
	changelog, heading, entry;

if ( !prevVersion || !newVersion ) {
	console.error( "Usage: node build/changelog.js <previous version> <new version>" );
	process.exit( 1 );
}

changelog = fs.readFileSync( file, "utf8" );
if ( changelog.split( /\r?\n/ ).some( function( line ) {
	return line.indexOf( newVersion + " / " ) === 0;
} ) ) {
	console.log( file + " already has entries for " + newVersion + ", leaving it as it is." );
	process.exit( 0 );
}

Object.keys( headings ).forEach( function( component ) {
	sections[ headings[ component ] ] = [];
} );

execFileSync( "git", [
	"log", "--no-merges", "--reverse", "--format=%H %s", prevVersion + "..HEAD"
], { encoding: "utf8" } ).split( /\r?\n/ ).filter( Boolean ).forEach( function( line ) {
	var hash = line.slice( 0, line.indexOf( " " ) ),
		subject = line.slice( line.indexOf( " " ) + 1 ),
		pullRequest = /\s*\(#(\d+)\)$/.exec( subject ),
		message = pullRequest ? subject.slice( 0, pullRequest.index ) : subject,
		prefix = /^(\w+): +(.+)$/.exec( message ),
		component = prefix ? prefix[ 1 ] : pullRequest ? "Core" : null,
		section;

	if ( !component || ignored.indexOf( component.toLowerCase() ) !== -1 ) {
		skipped.push( subject );
		return;
	}

	section = headings[ component.toLowerCase() ] || component;
	sections[ section ] = sections[ section ] || [];
	sections[ section ].push( "  * " + ( prefix ? prefix[ 2 ] : message ) + " " + ( pullRequest ?
		"[#" + pullRequest[ 1 ] + "](" + repoUrl + "/pull/" + pullRequest[ 1 ] + ")" :
		"[" + hash.slice( 0, 7 ) + "](" + repoUrl + "/commit/" + hash + ")" ) );
} );

heading = newVersion + " / " + new Date().toISOString().replace( /T.+/, "" );
entry = heading + "\n" + heading.replace( /./g, "=" ) + "\n\n" +
	Object.keys( sections ).filter( function( section ) {
		return sections[ section ].length;
	} ).map( function( section ) {
		return "## " + section + "\n" + sections[ section ].join( "\n" ) + "\n\n";
	} ).join( "" );

fs.writeFileSync( file, entry + changelog );

console.log( entry.trim() );
if ( skipped.length ) {
	console.log( "\nCommits left out of the changelog:\n  " + skipped.join( "\n  " ) );
}
