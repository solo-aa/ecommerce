const ADMIN = { username: "admin", password: "admin123" };
let users = JSON.parse(localStorage.getItem("users")) || [];
function signup(e) {
  e.preventDefault();
  const username = document.getElementById("signup-username").value.trim();
  const password = document.getElementById("signup-password").value.trim();
  if (!username || !password) { alert("Fill all fields"); return; }
  if (username === ADMIN.username) { alert("Username not allowed"); return; }
  const exists = users.find(u => u.username === username);
  if (exists) { alert("User exists"); return; }
  users.push({ username, password });
  localStorage.setItem("users", JSON.stringify(users));
  alert("Account created.");
  window.location.href = "login.html";
}
function login(e) {
  e.preventDefault();
  const username = document.getElementById("login-username").value.trim();
  const password = document.getElementById("login-password").value.trim();
  if (username === ADMIN.username && password === ADMIN.password) {
    localStorage.setItem("admin","true");
    localStorage.setItem("loggedInUser","admin");
    window.location.href="admin.html"; return;
  }
  users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u=>u.username===username && u.password===password);
  if (!user) { alert("Invalid login"); return; }
  localStorage.setItem("loggedInUser", username);
  window.location.href="index.html";
}
function logout() {
  localStorage.removeItem("loggedInUser");
  localStorage.removeItem("admin");
  window.location.href="login.html";
}