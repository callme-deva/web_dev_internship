// 1. Dark / Light Mode Toggle
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
});

// 2. Contact Form Email Validation
const contactForm = document.querySelector("#contact form");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("email-error");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = emailInput.value.trim();
  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!isValid) {
    emailError.textContent = "Please enter a valid email address.";
    emailInput.focus();
    return;
  }

  emailError.textContent = "";
  alert("Thanks! Your message has been validated.");
  contactForm.reset();
});

// 3. Back to Top Button
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
  backToTop.style.display = window.scrollY > 250 ? "block" : "none";
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});