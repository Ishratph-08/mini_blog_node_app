const express = require("express");
const router = express.Router();

// Login Page
router.get("/login", (req, res) => {
  res.render("users/login", { title: "Login" });
});

// Signup Page
router.get("/signup", (req, res) => {
  res.render("users/signup", { title: "Signup" });
});

// Dashboard Page
router.get("/dashboard", (req, res) => {
  res.render("users/dashboard", { title: "Dashboard" });
});

module.exports = router;
