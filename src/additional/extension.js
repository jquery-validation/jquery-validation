// Older "accept" file extension method. Old docs: http://docs.jquery.com/Plugins/Validation/Methods/accept
$.validator.addMethod( "extension", function( value, element, param ) {
	param = typeof param === "string" ? param.replace( /,/g, "|" ) : "png|jpe?g|gif";

	// The value of a file input covers only the first selected file
	var otherFiles = $.makeArray( element.files ).slice( 1 ),
		names = [ value ].concat( $.map( otherFiles, function( file ) { return file.name; } ) );

	return this.optional( element ) || !$.grep( names, function( name ) {
		return !name.match( new RegExp( "\\.(" + param + ")$", "i" ) );
	} ).length;
}, $.validator.format( "Please enter a value with a valid extension." ) );
