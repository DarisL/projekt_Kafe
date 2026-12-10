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
if (registerForm) {
  registerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const emri = registerForm.emri.value.trim();
    const email = registerForm.email.value.trim().toLowerCase();
    const password = registerForm.password.value;
    const again = registerForm.again.value;

    if (!emri || !email || !registerForm.tel.value.trim() || !registerForm.qyteti.value || !password) {
      showMessage("Plotësoni fushat e detyrueshme.", false);
      return;
    }

    if (password.length < 6) {
      showMessage("Fjalëkalimi duhet të ketë të paktën 6 shkronja.", false);
      return;
    }

    if (password !== again) {
      showMessage("Fjalëkalimet nuk përputhen.", false);
      return;
    }

    if (!registerForm.kushtet.checked) {
      showMessage("Duhet të pajtoheni me rregullat.", false);
      return;
    }

    const users = readUsers();
    if (users.some((item) => item.email === email)) {
      showMessage("Ky email është i regjistruar.", false);
      return;
    }

    users.push({
      emri: emri,
      email: email,
      password: password,
      qyteti: registerForm.qyteti.value
    });
    localStorage.setItem("users", JSON.stringify(users));
    registerForm.reset();
    showMessage("U regjistruat. Tani mund të hyni.", true);
  });
}
