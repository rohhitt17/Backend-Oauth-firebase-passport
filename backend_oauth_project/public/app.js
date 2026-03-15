// Redirect to Google login
const loginBtn = document.getElementById("google-login");
if (loginBtn) {
  loginBtn.addEventListener("click", () => {
    window.location.href = "/auth/google";
  });
}

// Display user info on success.html
const userDiv = document.getElementById("user-info");
if (userDiv) {
  const params = new URLSearchParams(window.location.search);
  const name = params.get("name");
  const email = params.get("email");
  const token = params.get("token");

  if (name && email && token) {
    userDiv.innerHTML = `
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>JWT:</strong> ${token}</p>
    `;
    localStorage.setItem("token", token); // optional store token
  }
}