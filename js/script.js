// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Form validation
const form = document.getElementById("betaForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const successMsg = document.getElementById("successMsg");

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // reset messages
  nameError.textContent = "";
  emailError.textContent = "";
  successMsg.textContent = "";

  let ok = true;

  if (nameInput.value.trim().length < 2) {
    nameError.textContent = "Please enter your name (at least 2 characters).";
    ok = false;
  }

  if (!isValidEmail(emailInput.value.trim())) {
    emailError.textContent = "Please enter a valid email address.";
    ok = false;
  }

  if (ok) {
    successMsg.textContent = "✅ You’re on the beta list! (Demo submission - no backend)";
    form.reset();
  }
});
