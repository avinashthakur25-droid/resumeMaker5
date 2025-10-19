// signup.js

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('signupForm');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form values
    const fullName = form.fullName.value.trim();
    const email = form.email.value.trim();
    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;

    // Validation checks
    if (fullName === "") {
      alert("Please enter your full name.");
      return;
    }

    // Basic email format check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    // Password length check
    if (password.length < 6) {
      alert("Password must be at least 6 characters long.");
      return;
    }

    // Password match check
    if (password !== confirmPassword) {
      alert("Passwords do not match. Please re-enter.");
      return;
    }

    // Optional: Password strength check (letters + numbers)
    const strongPassword = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;
    if (!strongPassword.test(password)) {
      alert("Password should include both letters and numbers.");
      return;
    }

    // If all checks pass
    alert("Signup successful (demo). Redirecting to login...");
    window.location.href = "login.html";
  });
});