function toggleMenu() {
  document.querySelector(".navlist").classList.toggle("show");
}

$(document).ready(function () {
  $('.review-slider').slick({
    slidesToShow: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: false
  });
});
