const USERS_API = "http://localhost:3006/users";
const registrationForm = document.getElementById("registrationForm");
const registrationMessage = document.getElementById("message");

registrationForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim().toLowerCase();
  const password = document.getElementById("password").value;

  if (!name || !email || password.length < 8) {
    registrationMessage.textContent = "Enter a name, valid email, and password of at least 8 characters.";
    registrationMessage.style.color = "#c22";
    return;
  }

  registrationMessage.textContent = "Checking email...";

  try {
    // First GET the users collection filtered by email to detect duplicates.
    const checkResponse = await axios.get(USERS_API, {
      params: { email: email }
    });

    if (checkResponse.data.length > 0) {
      registrationMessage.textContent = "Email already registered.";
      registrationMessage.style.color = "#c22";
      return;
    }

    // Only send POST when the GET check confirms the email is not in use.
    await axios.post(USERS_API, { name: name, email: email, password: password });

    registrationMessage.textContent = "Registration successful!";
    registrationMessage.style.color = "#168344";
    registrationForm.reset();
  } catch (error) {
    registrationMessage.textContent = "Registration failed. Make sure JSON Server is running.";
    registrationMessage.style.color = "#c22";
  }
});