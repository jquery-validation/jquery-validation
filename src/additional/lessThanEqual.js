$.validator.addMethod( "lessThanEqual", function( value, element, param ) {
    var target = $( param );

    if ( this.settings.onfocusout && target.not( ".validate-lessThanEqual-blur" ).length ) {
        target.addClass( "validate-lessThanEqual-blur" ).on( "blur.validate-lessThanEqual", function() {
            $( element ).valid();
        } );
    }

    var targetValue = this.normalizeValue( target[ 0 ], target.val() ),
        number = String( value ).trim() === "" ? NaN : Number( value ),
        targetNumber = String( targetValue ).trim() === "" ? NaN : Number( targetValue );

    // Compare numerically so that negative numbers are ordered correctly
    // (e.g. "-2" is less than "-1"), falling back to a string comparison
    // for values that are not numbers.
    if ( isNaN( number ) || isNaN( targetNumber ) ) {
        return value <= targetValue;
    }

    return number <= targetNumber;
}, "Please enter a lesser value." );
