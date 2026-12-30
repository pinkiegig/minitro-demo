jQuery(document).ready(function($){
    "use strict";

    $('.price-table').each(function(index) {
		$(this).attr('id', 'pricing-table-'+index);
	});

    /* =============== Ajax Contact Form ===================== */
    $('#contactform').submit(function(){
        var action = $(this).attr('action');
        $("#message").slideUp(750,function() {
        $('#message').hide();
            $('#submit')
            .after('<img src="images/ajax-loader.gif" class="loader" />')
            .attr('disabled','disabled');
        $.post(action, {
            name: $('#name').val(),
            email: $('#email').val(),
            comments: $('#comments').val(),
            verify: $('#verify').val()
        },
            function(data){
                document.getElementById('message').innerHTML = data;
                $('#message').slideDown('slow');
                $('#contactform img.loader').fadeOut('slow',function(){$(this).remove()});
                $('#submit').removeAttr('disabled');
                if(data.match('success') != null) $('#contactform').slideUp('slow');

            }
        );
        });
        return false;
    });

    /*** FIXED Menu APPEARS ON SCROLL DOWN ***/
    $(window).on('scroll', function(){
        var scroll = $(window).scrollTop();
        if (scroll >= 50) {
        $(".forsticky").addClass("sticky");
        }
        else{
        $(".forsticky").removeClass("sticky");
        $(".forsticky").addClass("");
        }
    });

    /*================== Location Map Hide/Show =====================*/
    $('.view-location').on("click", function(){
        $('.google-map').addClass('active');
    });
    $('.hide-location').on("click", function(){
        $('.google-map').removeClass('active');
    });

    /* Skip Loading */
    $('.page-loading > span').on('click', function(){
        $(this).parent().fadeOut();
    });

    /* Signin Popup */
    $('.searchheader > span').on('click', function(){
        $(this).parent().toggleClass('active');
    });

    /* Scroll top */
    $(".scroll-top").on('click', function(){
      $("html, body").animate({ scrollTop: 0 }, "slow");
      return false;
    });

    /* Accordian */
    $(".accordiansec > h2:first").addClass('active');
    $(".accordiansec > h2:first").next('.accordiancontent').slideDown().addClass('active');
    $(".accordiansec > h2").on('click', function(){
        $('.accordiansec > h2').removeClass('active')
        $('.accordiancontent').slideUp();
        $('.accordiancontent').removeClass('active');
        $(this).addClass('active');
        $(this).next('.accordiancontent').slideDown().addClass('active');
    });

    $('#toggle-widget .content').hide();
        $('#toggle-widget h2:first').addClass('active').next().slideDown('fast');
        $('#toggle-widget h2').on("click", function(){
        if($(this).next().is(':hidden')) {
        $('#toggle-widget h2').removeClass('active').next().slideUp('fast');
        $(this).toggleClass('active').next().slideDown('fast');
        }
    });



    /* Mobile Menu Icon */
    $('.navTrigger').on("click", function(){
      $(this).toggleClass('active');
      $("nav, .responsivemenu").toggleClass('active');
    });


    /*** TABS SEC ***/
    $('.tab-sec .tab-content:first').fadeIn('fast');
    $('.tab-sec li a').on("click", function(){
        var tab_id = $(this).attr('data-tab');
        $('.tab-sec li a').removeClass('current');
        $('.tab-sec .tab-content').fadeOut();
        $(this).addClass('current');
        $("#"+tab_id).fadeIn('fast');
    });

    /*** SIDEBAR TABS SEC ***/
    $('.post-tabs .tab-content:first').slideDown('fast');
    $('.post-tabs li a').on("click", function(){
        var tab_ids = $(this).attr('data-tab');
        $('.post-tabs li a').removeClass('current');
        $('.post-tabs .tab-content').slideUp();
        $(this).addClass('current');
        $("#"+tab_ids).slideDown('fast');
    });

    /*** TABS SEC ***/
    $('.tab-sec2 .tab-content2:first').slideDown('fast');
    $('.tab-sec2 li a').on("click", function(){
        var tab_id = $(this).attr('data-tab');
        $('.tab-sec2 li a').removeClass('current');
        $('.tab-sec2 .tab-content2').slideUp();
        $('.tab-sec2 .tab-content2').removeClass('current');
         $(this).addClass('current');
        $("#"+tab_id).slideDown('fast');
    });

    /*** QUICK POST SHARE ***/
    $('.quick-post-share > span').on('click', function (){
        $(this).parent().toggleClass('active');
    });

    /* Responsive Menu Dropdown */
    $(".responsivemenu").on("click",function(e){
        e.stopPropagation();
    });
    $(".responsivemenu ul > li.menu-item-has-children > a").on("click",function(){
        $(this).parent().siblings().children("ul").slideUp();
        $(this).parent().siblings().removeClass("active");
        $(this).parent().children("ul").slideToggle();
        $(this).parent().toggleClass("active");
        return false;
    });

    $(window).on('load',function(){
        "use strict";

        $('.page-loading').fadeOut();

    });

});

jQuery(document).ready(function($){
    "use strict";
    $(window).load(function(){


        var $portfolio = $('#masonry');
        $portfolio.isotope({
        masonry: {
          columnWidth:0
        }
        });

        var $portfolio2 = $('#portfolio-masonry');
        $portfolio2.isotope({
        masonry: {
          columnWidth:1
        }
        });

        var $portfolio3 = $('#gallerymasonry');
        $portfolio3.isotope({
        masonry: {
          columnWidth:1
        }
        });

        var $portfolio4 = $('#justmasonry');
        $portfolio4.isotope({
        masonry: {
          columnWidth:1
        }
        });

        var $portfolio5 = $('#dylay');
        $portfolio5.isotope({
        masonry: {
          columnWidth:1
        }
        });

        var $optionSets = $('#options .option-set'),
          $optionLinks = $optionSets.find('a');

        $optionLinks.click(function(){
            var $this = $(this);
            // don't proceed if already selected
            if ( $this.hasClass('selected') ) {
              return false;
            }
            var $optionSet = $this.parents('.option-set');
            $optionSet.find('.selected').removeClass('selected');
            $this.addClass('selected');
            var options = {},
                key = $optionSet.attr('data-option-key'),
                value = $this.attr('data-option-value');
            // parse 'false' as false boolean
            value = value === 'false' ? false : value;
            options[ key ] = value;
            if ( key === 'layoutMode' && typeof changeLayoutMode === 'function' ) {
              // changes in layout modes need extra logic
              changeLayoutMode( $this, options )
            } else {
              // otherwise, apply new options
              $portfolio.isotope( options );
              $portfolio2.isotope( options );
            }

            return false;
        });
    });


});



