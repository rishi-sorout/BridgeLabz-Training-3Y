$(document).ready(function () {
  // Demo email list; a real application must check uniqueness on the server/database.
  const registeredEmails = ["student@example.com", "admin@example.com"];

  function setFieldValidity($field, isValid) {
    // Apply a red border to invalid inputs and a green border to valid ones.
    $field.css("border", isValid ? "2px solid #159957" : "2px solid #d62828");
  }

  $("#registration-form").on("submit", function (event) {
    event.preventDefault();

    const name = $("#name").val().trim();
    const email = $("#email").val().trim().toLowerCase();
    const password = $("#password").val();

    const nameValid = name.length > 0;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const emailValid = emailPattern.test(email) && !registeredEmails.includes(email);
    const passwordValid = password.length >= 8;

    setFieldValidity($("#name"), nameValid);
    setFieldValidity($("#email"), emailValid);
    setFieldValidity($("#password"), passwordValid);

    if (nameValid && emailValid && passwordValid) {
      $("#message").css("color", "#17623c").text("Registration successful! Welcome, " + name + ".");
      // In this front-end demo, add the email to the list to prevent duplicate submissions.
      registeredEmails.push(email);
      this.reset();
      $("#registration-form input").css("border", "1px solid #bfc8d5");
    } else {
      const errors = [];
      if (!nameValid) errors.push("Name is required");
      if (!emailValid) errors.push("Enter a valid, unused email address");
      if (!passwordValid) errors.push("Password must be at least 8 characters");
      $("#message").css("color", "#d62828").text(errors.join(". ") + ".");
    }
  });
});
