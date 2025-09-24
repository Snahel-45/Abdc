(function($) { 

	"use strict";
	
	/* ================ Revolution Slider. ================ */
	if($('.tp-banner').length > 0){
		$('.tp-banner').show().revolution({
			delay:6000,
	        startheight: 550,
	        startwidth: 1040,
	        hideThumbs: 1000,
	        navigationType: 'none',
	        touchenabled: 'on',
	        onHoverStop: 'on',
	        navOffsetHorizontal: 0,
	        navOffsetVertical: 0,
	        dottedOverlay: 'none',
	        fullWidth: 'on'
		});
	}
	if($('.tp-banner-full').length > 0){
		$('.tp-banner-full').show().revolution({
			delay:6000,
	        hideThumbs: 1000,
	        navigationType: 'none',
	        touchenabled: 'on',
	        onHoverStop: 'on',
	        navOffsetHorizontal: 0,
	        navOffsetVertical: 0,
	        dottedOverlay: 'none',
	        fullScreen: 'on'
		});
	}
	
/*testimonials*/
  $(document).ready(function() { 
  $(".owl-carousel").owlCarousel({
	loop:true,
	margin:10,
	nav:false,
	responsiveClass:true,
	responsive:{
		0:{
			items:1,
			nav:true
		},
		700:{
			items:1,
			nav:true
		},
		1170:{
			items:3,
			nav:true
		}
	}
  });	

/**faq**/
	$('.collaps h4').each(function() {
		var tis = $(this), state = false;
		tis.on('click', function() {
			var answer = tis.next('p').hide().css('height','auto').slideUp();
			$('.collaps p').hide().css('height','auto').slideUp();
			$('.collaps h4').removeClass("active");
			answer.slideToggle(state);
			state = true;
			tis.toggleClass('active',state);
		});
	});
	});

	
})(jQuery);