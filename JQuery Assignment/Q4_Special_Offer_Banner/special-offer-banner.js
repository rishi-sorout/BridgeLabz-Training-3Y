$(document).ready(function () {
  const $banners = $(".banner");

  $("#hide").on("click", function () { $banners.first().hide(); });
  $("#show").on("click", function () { $banners.show(); });
  $("#slide-up").on("click", function () { $banners.slideUp(400); });
  $("#slide-down").on("click", function () { $banners.slideDown(400); });
  $("#fade-out").on("click", function () { $banners.fadeOut(400); });
  $("#fade-in").on("click", function () { $banners.fadeIn(400); });

  // Rotate the visible offer every five seconds using fadeOut() and fadeIn().
  let currentIndex = 0;
  $banners.hide().eq(0).show();

  setInterval(function () {
    const $current = $banners.eq(currentIndex);
    currentIndex = (currentIndex + 1) % $banners.length;
    $current.fadeOut(350, function () {
      $banners.eq(currentIndex).fadeIn(350);
    });
  }, 5000);
});
