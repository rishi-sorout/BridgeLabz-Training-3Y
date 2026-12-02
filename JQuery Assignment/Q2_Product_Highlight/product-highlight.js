$(document).ready(function () {
  // Clicking a product highlights it; stop propagation for its favorite button.
  $(".product").on("click", function () {
    $(this).toggleClass("highlight");
    if ($(this).data("stock") === "out") {
      alert($(this).find("h2").text() + " is currently out of stock.");
    }
  });

  // Reveal extra details while the pointer is over a product.
  $(".product").hover(
    function () { $(this).find(".details").stop(true, true).slideDown(150); },
    function () { $(this).find(".details").stop(true, true).slideUp(150); }
  );

  // Favorite button toggles the selected class and prevents the card click handler.
  $(".favorite").on("click", function (event) {
    event.stopPropagation();
    $(this).toggleClass("selected").text($(this).hasClass("selected") ? "♥" : "♡");
  });
});
