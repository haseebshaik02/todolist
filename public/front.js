// ===== LOGIN =====
const loginBtn = document.querySelector("#loginBtn");
if (loginBtn) {
  loginBtn.addEventListener("click", async () => {
    const username = document.querySelector("#username").value;
    const password = document.querySelector("#password").value;
    try {
      const res = await fetch("/logs/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });
      if (res.ok) window.location.href = "/home.html";
      else alert(await res.text());
    } catch {
      alert("Login error ❌");
    }
  });
}

// ===== SIGNUP =====
const signupBtn = document.querySelector("#signupBtn");
if (signupBtn) {
  signupBtn.addEventListener("click", async () => {
    const username = document.querySelector("#suUsername").value;
    const password = document.querySelector("#suPassword").value;
    try {
      const res = await fetch("/logs/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });
      if (res.ok) window.location.href = "/login.html";
      else alert(await res.text());
    } catch {
      alert("Signup error ❌");
    }
  });
}

// ===== TASKS =====
const addBtn = document.querySelector("#addBtn");
const getBtn = document.querySelector("#getBtn");
const clearBtn = document.querySelector("#clearBtn");
const logoutBtn = document.querySelector("#logoutBtn");

if (addBtn) {
  addBtn.addEventListener("click", async () => {
    const task = document.querySelector("#taskInput").value;
    if (!task.trim()) return alert("Enter a task!");
    await fetch("/tasks/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task })
    });
    document.querySelector("#taskInput").value = "";
  });
}

if (getBtn) {
  getBtn.addEventListener("click", async () => {
    const res = await fetch("/tasks/all");
    if (res.ok) {
      const tasks = await res.json();
      document.querySelector("#taskList").innerText = tasks.join("\n");
    } else alert(await res.text());
  });
}

if (clearBtn) {
  clearBtn.addEventListener("click", async () => {
    await fetch("/tasks/clear", { method: "DELETE" });
    document.querySelector("#taskList").innerText = "";
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    window.location.href = "/logs/logout";
  });
}
