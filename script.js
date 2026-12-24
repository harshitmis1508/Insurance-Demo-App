const form = document.getElementById("login-form");
const email = document.getElementById("email");
const password = document.getElementById("password");
const showPassword = document.getElementById("show-password");
const formStatus = document.getElementById("form-status");

// Show an error under a field, or clear it when the message is empty
function setError(input, message) {
  document.getElementById(`${input.id}-error`).textContent = message;
  input.setAttribute("aria-invalid", message ? "true" : "false");
}

function getEmailError() {
  if (!email.value.trim()) return "Enter your email.";
  if (!email.validity.valid) return "Enter a valid email, like name@example.com.";
  return "";
}

function getPasswordError() {
  return password.value ? "" : "Enter your password.";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "";

  const emailError = getEmailError();
  const passwordError = getPasswordError();
  setError(email, emailError);
  setError(password, passwordError);

  // Move the cursor to the first field that needs fixing
  if (emailError) {
    email.focus();
    return;
  }
  if (passwordError) {
    password.focus();
    return;
  }

  // TODO: send the details to a server over HTTPS. Never check passwords here:
  // anyone can read this file.
  formStatus.textContent = "Your details look valid, but sign-in isn't connected to a server yet.";
});

email.addEventListener("input", () => setError(email, ""));
password.addEventListener("input", () => setError(password, ""));

showPassword.addEventListener("change", () => {
  password.type = showPassword.checked ? "text" : "password";
});
