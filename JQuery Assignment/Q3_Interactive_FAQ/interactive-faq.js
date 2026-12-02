$(document).ready(function () {
  // Click a question to show or hide only its own answer.
  $(".question").on("click", function () {
    $(this).next(".answer").slideToggle(180);
    $(this).toggleClass("active");
  });

  // Hover styling is applied temporarily and reset when the pointer leaves.
  $(".question").hover(
    function () { $(this).css("color", "#087c72"); },
    function () { if (!$(this).hasClass("active")) $(this).css("color", "#263b59"); }
  );

  // Double-clicking any question closes every answer.
  $(".question").on("dblclick", function () {
    $(".answer").slideUp(180);
    $(".question").removeClass("active").css("color", "#263b59");
  });

  // Focus and blur on an answer input style its parent FAQ question.
  $(".answer input").on("focus", function () {
    $(this).closest(".faq-item").find(".question").css("background", "#dff5ef");
  }).on("blur", function () {
    $(this).closest(".faq-item").find(".question").css("background", "");
  });
});
