function readUsers() {
  try {
    const data = JSON.parse(localStorage.getItem("users") || "[]");
    return Array.isArray(data) ? data : [];
  } catch (error) {
    return [];
  }
}

function showMessage(text, ok) {
  const message = document.querySelector("#form-message");
  message.textContent = text;
  message.className = ok ? "form-message ok" : "form-message error";
}

document.querySelectorAll(".toggle-password").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.target);
    const visible = input.type === "text";
    input.type = visible ? "password" : "text";
    button.textContent = visible ? "Shfaq" : "Fshih";
  });
});

const loginForm = document.querySelector("#login-form");
const registerForm = document.querySelector("#register-form");

if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = loginForm.email.value.trim().toLowerCase();
    const password = loginForm.password.value;
    const user = readUsers().find((item) => item.email === email && item.password === password);

    if (!email || !password) {
      showMessage("Shkruani email-in dhe fjalëkalimin.", false);
      return;
    }

    if (!user) {
      showMessage("Email-i ose fjalëkalimi nuk është i saktë.", false);
      return;
    }

    showMessage("Hyrja u krye. Mirë se vini, " + user.emri + ".", true);
  });
}
