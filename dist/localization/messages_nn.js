(function( factory ) {
	if ( typeof define === "function" && define.amd ) {
		define( ["jquery", "../jquery.validate"], factory );
	} else if (typeof module === "object" && module.exports) {
		module.exports = factory( require( "jquery" ) );
	} else {
		factory( jQuery );
	}
}(function( $ ) {

/*
 * Translated default messages for the jQuery validation plugin.
 * Locale: NN (Norwegian Nynorsk; Norsk nynorsk)
 */
$.extend( $.validator.messages, {
	required: "Oppgi ein verdi.",
	remote: "Ugyldig verdi.",
	email: "Oppgi ei gyldig e-postadresse.",
	url: "Oppgi ei gyldig nettadresse.",
	date: "Oppgi ein gyldig dato.",
	dateISO: "Oppgi ein gyldig dato (ÅÅÅÅ-MM-DD).",
	number: "Oppgi eit gyldig tal.",
	digits: "Skriv berre tal.",
	equalTo: "Skriv same verdi igjen.",
	maxlength: $.validator.format( "Maksimalt {0} teikn." ),
	minlength: $.validator.format( "Minimum {0} teikn." ),
	rangelength: $.validator.format( "Oppgi minimum {0} og maksimum {1} teikn." ),
	range: $.validator.format( "Oppgi ein verdi mellom {0} og {1}." ),
	max: $.validator.format( "Oppgi ein verdi som er mindre enn eller lik {0}." ),
	min: $.validator.format( "Oppgi ein verdi som er større enn eller lik {0}." ),
	step: $.validator.format( "Oppgi ein verdi som er eit multiplum av {0}." ),
	creditcard: "Oppgi eit gyldig kredittkortnummer."
} );
return $;
}));