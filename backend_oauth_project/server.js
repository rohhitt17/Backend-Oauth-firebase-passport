require("dotenv").config();
const express = require("express");
const axios = require("axios");
const jwt = require("jsonwebtoken");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Serve frontend
app.use(express.static(path.join(__dirname, "public")));

// -------------------- GOOGLE LOGIN URL --------------------
app.get("/auth/google", (req, res) => {
  const redirectURI = `http://localhost:${PORT}/auth/google/callback`;
  const googleAuthURL =
    "https://accounts.google.com/o/oauth2/v2/auth?" +
    `client_id=${process.env.GOOGLE_CLIENT_ID}` +
    `&redirect_uri=${redirectURI}` +
    "&response_type=code" +
    "&scope=profile email";

  res.redirect(googleAuthURL);
});

// -------------------- GOOGLE CALLBACK --------------------
app.get("/auth/google/callback", async (req, res) => {
  const code = req.query.code;

  if (!code) return res.send("No code found");

  try {
    // 1️⃣ Exchange code for access token
    const tokenResponse = await axios.post(
      "https://oauth2.googleapis.com/token",
      {
        client_id: process.env.GOOGLE_CLIENT_ID,
        client_secret: process.env.GOOGLE_CLIENT_SECRET,
        code: code,
        redirect_uri: `http://localhost:${PORT}/auth/google/callback`,
        grant_type: "authorization_code",
      }
    );

    const accessToken = tokenResponse.data.access_token;

    // 2️⃣ Get user info
    const userResponse = await axios.get(
      "https://www.googleapis.com/oauth2/v2/userinfo",
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    const user = userResponse.data;

    // 3️⃣ Create JWT token
    const token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: "1h" });

    // 4️⃣ Redirect to frontend success page with token
    res.redirect(
      `/success.html?name=${user.name}&email=${user.email}&token=${token}`
    );
  } catch (err) {
    console.log(err.response?.data || err.message);
    res.send("Google authentication failed");
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});