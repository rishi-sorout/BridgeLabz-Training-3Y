$(document).ready(function () {
  // Choose a greeting from the visitor's local time.
  const hour = new Date().getHours();
  let greeting;

  if (hour < 12) {
    greeting = "Good morning!";
  } else if (hour < 17) {
    greeting = "Good afternoon!";
  } else {
    greeting = "Good evening!";
  }

  $("#greeting").text(greeting);

  const quotes = [
    "Great things are done by a series of small things.",
    "Believe you can and you are halfway there.",
    "Every expert was once a beginner.",
    "Your future is created by what you do today.",
    "Progress, not perfection."
  ];

  // Replace the greeting with a randomly selected motivational quote.
  $("#change-greeting").on("click", function () {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    $("#greeting").text(quotes[randomIndex]);
  });

  // Toggle the welcome paragraph without removing it from the page.
  $("#toggle-message").on("click", function () {
    $("#welcome-message").toggle();
    $(this).text($("#welcome-message").is(":visible") ? "Hide Welcome Message" : "Show Welcome Message");
  });

  // Clicking the greeting itself displays an alert.
  $("#greeting").on("click", function () {
    alert("Keep learning and make today count!");
  });
});
