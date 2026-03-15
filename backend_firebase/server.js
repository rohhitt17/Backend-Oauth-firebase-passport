 //create project
 //enable email/password
 //service acc->admin SDK private key->connection +download Json->firebase-admin.Json
 //firebase-admin
 //POST https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=AIzaSyC2LEKtiWacXnWX0U1airx3h-FkdCJrypU
 const express = require("express");
const admin = require("firebase-admin");

const app = express();
app.use(express.json());

// initialize firebase admin
admin.initializeApp({
  credential: admin.credential.cert(require("./firebase-admin.json")),
});

// auth middleware
async function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: "Token missing!" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decodedToken = await admin.auth().verifyIdToken(token);
    req.user = decodedToken;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

// public route
app.get("/", (req, res) => {
  res.json({ message: "Public API" });
});

// protected route
app.get("/profile", authenticate, (req, res) => {
  res.json({
    message: "Authenticated User",
    user: req.user,
  });
});

app.listen(3000, () => {
  console.log("Firebase backend running on port 3000");
});