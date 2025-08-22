const express = require("express");
const router = express.Router();
const User = require("../collectionsdb/userauth");
const Task = require("../collectionsdb/usertasks");

// -------- SIGNUP --------
router.post("/signup", async (req, res) => {
  const { username, password } = req.body;
  try {
    const exists = await User.findOne({ username });
    if (exists) return res.status(400).send("Username already taken ❌");

    const newUser = new User({ username, password });
    await newUser.save();

    const newTask = new Task({ username });
    await newTask.save();

    res.send("Signup successful ✅");
  } catch (err) {
    res.status(500).send("Error signing up ❌");
  }
});

// -------- LOGIN --------
router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ username, password });
    if (!user) return res.status(401).send("Invalid credentials ❌");

    req.session.user = username;
    res.send("Login successful ✅");
  } catch (err) {
    res.status(500).send("Error logging in ❌");
  }
});

// -------- LOGOUT --------
router.get("/logout", (req, res) => {
  req.session.destroy(err => {
    if (err) return res.status(500).send("Logout error ❌");
    res.clearCookie("connect.sid");
    res.redirect("/");
  });
});

module.exports = router;
