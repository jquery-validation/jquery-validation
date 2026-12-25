/*jshint node:true */
/*global JSON:false */

/*
 * Sets the "version" property of the given JSON files, keeping their indentation.
 * Used by .github/workflows/release.yml
 *
 *   node build/set-version.js <version> <file>...
 */

"use strict";

var fs = require( "fs" ),
	version = process.argv[ 2 ],
	files = process.argv.slice( 3 );

if ( !version || !files.length ) {
	console.error( "Usage: node build/set-version.js <version> <file>..." );
	process.exit( 1 );
}

files.forEach( function( file ) {
	var text = fs.readFileSync( file, "utf8" ),
		indentation = text.match( /\n([\t\s]+)/ )[ 1 ],
		json = JSON.parse( text );

	console.log( "Updating " + file + "..." );
	json.version = version;
	fs.writeFileSync( file, JSON.stringify( json, null, indentation ) + "\n" );
} );
