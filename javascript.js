function togglePassword() {
  const password = document.getElementById("password");
  const eyeIcon1 = document.getElementById("eyeIcon1");

  if (password.type === "password") {
    password.type = "text";
    eyeIcon1.classList.remove("fa-eye");
    eyeIcon1.classList.add("fa-eye-slash");
  } else {
    password.type = "password";
    eyeIcon1.classList.remove("fa-eye-slash");
    eyeIcon1.classList.add("fa-eye");
  }
}

function toggleConfirmPassword() {
  const confirmPassword = document.getElementById("confirmPassword");
  const eyeIcon2 = document.getElementById("eyeIcon2");

  if (confirmPassword.type === "password") {
    confirmPassword.type = "text";
    eyeIcon2.classList.remove("fa-eye");
    eyeIcon2.classList.add("fa-eye-slash");
  } else {
    confirmPassword.type = "password";
    eyeIcon2.classList.remove("fa-eye-slash");
    eyeIcon2.classList.add("fa-eye");
  }
}