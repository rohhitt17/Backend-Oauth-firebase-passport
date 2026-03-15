async function login() {

const username = document.getElementById("username").value;
const password = document.getElementById("password").value;

const res = await fetch("/login", {
method: "POST",
headers: {
"Content-Type": "application/json"
},
credentials: "same-origin",
body: JSON.stringify({ username, password })
});

const data = await res.json();

document.getElementById("output").innerText =
JSON.stringify(data, null, 2);

}

async function getProfile() {

const res = await fetch("/profile", {
credentials: "same-origin"
});

const data = await res.json();

document.getElementById("output").innerText =
JSON.stringify(data, null, 2);

}

async function logout() {

const res = await fetch("/logout");

const data = await res.json();

document.getElementById("output").innerText =
JSON.stringify(data, null, 2);

}