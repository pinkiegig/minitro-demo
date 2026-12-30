//-----JS for Price Range slider-----

$(function() {
	$( "#slider-range" ).slider({
	  range: true,
	  min: 130,
	  max: 500,
	  values: [ 130, 250 ],
	  slide: function( event, ui ) {
		$( "#amount" ).val( "$" + ui.values[ 0 ] + " - $" + ui.values[ 1 ] );
	  }
	});
	$( "#amount" ).val( "$" + $( "#slider-range" ).slider( "values", 0 ) +
	  " - $" + $( "#slider-range" ).slider( "values", 1 ) );
});


$(function() {
	$( "#slider-range2" ).slider({
	  range: true,
	  min: 130,
	  max: 500,
	   values: [ 130, 250 ],
	  slide: function( event, ui ) {
		$( "#amounts" ).val( "$" + ui.values[ 0 ] + " - $" + ui.values[ 1 ] );
	  }
	});
	$( "#amounts" ).val( "$" + $( "#slider-range2" ).slider( "values", 0 ) +
	  " - $" + $( "#slider-range2" ).slider( "values", 1 ) );
});