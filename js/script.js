$(function(){ 
  $('.global-slider').slick({
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 3000,
    pauseOnHover:false,
    pauseOnFocus:false,
    arrows:true,
    prevArrow:".two",
    nextArrow:".one", 
    centerMode:true,
    dots: false,
    centerPadding: "0px", 
    responsive: [
      {
          breakpoint: 999,
          settings: "slick"
      },
      {
          breakpoint: 768,
           settings: {
                  slidesToShow: 6,
                  slidesToScroll: 1,
                  infinite: true,
                  autoplay:false,
                  dots: false,
                  vertical:true,
              }
      }
  ]
  });
  $('.profile').slick({
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 3000,
    pauseOnHover:false,
    pauseOnFocus:false,
    arrows:true,
    prevArrow:".left",
    nextArrow:".right", 
    centerMode:true,
    dots: false,
    centerPadding: "0px", 
  });
  $('.counter').counterUp(
    {
        delay: 10,
        time: 3000
    }
  ); 
})
 