// Show/Hide Password
document.querySelectorAll(".toggle-password").forEach(icon => {
  icon.addEventListener("click", () => {
    let input = document.getElementById(icon.dataset.target);
    input.type = input.type === "password" ? "text" : "password";
    icon.classList.toggle("bi-eye");
    icon.classList.toggle("bi-eye-slash");
  });
});

// Password Match Check
document.getElementById("registerForm").addEventListener("submit", (e) => {
  e.preventDefault();
  let pass = document.getElementById("regPassword").value;
  let confirm = document.getElementById("confirmPassword").value;
  let feedback = document.getElementById("passwordFeedback");

  if (pass !== confirm) {
    feedback.textContent = "Passwords do not match!";
  } else {
    feedback.textContent = "";
    alert("Registration Successful ✅");
  }
});

// Dummy AJAX Username Check
document.getElementById("username").addEventListener("blur", () => {
  let username = document.getElementById("username").value;
  let feedback = document.getElementById("usernameFeedback");

  // Simulated AJAX check
  setTimeout(() => {
    if (username.toLowerCase() === "admin") {
      feedback.textContent = "Username already exists!";
    } else {
      feedback.textContent = "";
    }
  }, 500);
});

// Login Form
document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Login Successful 🎉");
});
