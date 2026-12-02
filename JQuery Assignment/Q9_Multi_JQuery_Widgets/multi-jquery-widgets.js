// jQ1 is jQuery 1.12.4; jQ2 is jQuery 3.7.1.
jQ1(function () {
  let activeSlide = 0;
  const $slides = jQ1(".slide");

  function showSlide(index) {
    activeSlide = (index + $slides.length) % $slides.length;
    $slides.hide().eq(activeSlide).fadeIn(250);
  }

  // Version 1 manages the carousel and rotates its slides.
  showSlide(0);
  jQ1("#next-slide").on("click", function () { showSlide(activeSlide + 1); });
  jQ1("#previous-slide").on("click", function () { showSlide(activeSlide - 1); });
  setInterval(function () { showSlide(activeSlide + 1); }, 3000);

  // Version 1 also highlights the widget that the user clicks.
  jQ1(".widget").on("click", function (event) {
    if (!jQ1(event.target).is("button")) {
      jQ1(".widget").removeClass("active");
      jQ1(this).addClass("active");
    }
  });
});

jQ2(function () {
  // Version 2 controls the notification modal.
  jQ2("#open-modal").on("click", function () {
    jQ2("#notice-modal").css("display", "flex");
  });
  jQ2("#close-modal, #notice-modal").on("click", function (event) {
    if (event.target === this || event.target.id === "close-modal") {
      jQ2("#notice-modal").hide();
    }
  });

  // Version 2 attaches a simple tooltip behavior to all tooltip targets.
  jQ2(".tooltip-target").on("mouseenter", function () {
    const message = jQ2(this).attr("title");
    jQ2(this).data("saved-title", message).removeAttr("title");
    jQ2("<span class='custom-tooltip'> " + message + "</span>").insertAfter(this);
  }).on("mouseleave", function () {
    jQ2(this).attr("title", jQ2(this).data("saved-title"));
    jQ2(this).next(".custom-tooltip").remove();
  });
});
