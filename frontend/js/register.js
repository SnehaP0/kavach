async function log(e) {
  e.preventDefault();
  const errorEl = document.getElementById("error");
  errorEl.style.display = "none";

  const user_data = {
    username: document.getElementById("mail").value,
    password: document.getElementById("pass").value,
    name: document.getElementById("name").value,
  };
    if (!user_data.name.trim()) {
    errorEl.textContent = "Name cannot be empty";
    errorEl.style.display = "block";
    return;
  }

  try {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user_data),
    });
    const result = await res.json();

    if (!res.ok) {
      errorEl.textContent = result.error;
      errorEl.style.display = "block";
      return;
    }
    window.location.href = "/dashboard";
  } catch (error) {
    errorEl.textContent = "Something went wrong. Try again.";
    errorEl.style.display = "block";
  }
}
document.getElementById("cr").addEventListener("click", log);