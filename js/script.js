$(document).ready(function () {
  const $carousel = $(".owl-carousel");
  if (!$carousel.length || typeof $carousel.owlCarousel !== "function") return;

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  $carousel.owlCarousel({
    loop: true,
    margin: 10,
    nav: true,
    dots: true,
    center: true,
    autoplay: !prefersReducedMotion,
    autoplayTimeout: 5500,
    autoplayHoverPause: true,
    navText: [
      "<i class='fa fa-angle-left' aria-hidden='true'></i>",
      "<i class='fa fa-angle-right' aria-hidden='true'></i>",
    ],
    responsive: {
      0: { items: 1 },
      600: { items: 1 },
      1000: { items: 3 },
    },
    onInitialized: function () {
      $(".owl-prev").attr("aria-label", "Previous testimonial");
      $(".owl-next").attr("aria-label", "Next testimonial");
      $(".owl-dot").each(function (idx) {
        $(this).attr("aria-label", `Go to testimonial ${idx + 1}`);
      });
    },
  });
});
