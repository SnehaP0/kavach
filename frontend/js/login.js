async function log(e) {
  e.preventDefault();
  const errorEl = document.getElementById("errorMsg");
  errorEl.style.display = "none";

  const username = document.getElementById("mail").value;
  const password = document.getElementById("pass").value;

  try {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.error || "Failed to log in");
    window.location.href = "/dashboard";
  } catch (error) {
    errorEl.textContent = error.message;
    errorEl.style.display = "block";
  }
}
document.getElementById("login-form").addEventListener("submit", log);