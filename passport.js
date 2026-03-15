const express = require("express");
const session = require("express-session");
const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;

const app = express();

// Body parser
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Serve frontend
app.use(express.static("public"));

// Session
app.use(
  session({
    secret: "passport_secret",
    resave: false,
    saveUninitialized: false,
  })
);

app.use(passport.initialize());
app.use(passport.session());

// Dummy user database
const users = [
  { id: 1, username: "admin", password: "admin123" },
];

// Passport strategy
passport.use(
  new LocalStrategy((username, password, done) => {
    const user = users.find((u) => u.username === username);

    if (!user) {
      return done(null, false, { message: "User not found" });
    }

    if (user.password !== password) {
      return done(null, false, { message: "Wrong password" });
    }

    return done(null, user);
  })
);

// Serialize
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// Deserialize
passport.deserializeUser((id, done) => {
  const user = users.find((u) => u.id === id);
  done(null, user);
});

// Login route
app.post("/login", passport.authenticate("local"), (req, res) => {
  res.json({ message: "Login successful" });
});

// Protected route
app.get("/profile", (req, res) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ error: "Not authenticated" });
  }

  res.json(req.user);
});

// Logout
app.get("/logout", (req, res) => {
  req.logout(() => {
    res.json({ message: "Logged out" });
  });
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});