const express = require("express");
const router = express.Router();
const Task = require("../collectionsdb/usertasks");

// Middleware to check login
function auth(req, res, next) {
  if (!req.session.user) return res.status(401).send("Login first ❌");
  next();
}

// -------- ADD TASK --------
router.post("/add", auth, async (req, res) => {
  try {
    await Task.updateOne(
      { username: req.session.user },
      { $push: { tasks: req.body.task } }
    );
    res.send("Task added ✅");
  } catch (err) {
    res.status(500).send("Error adding task ❌");
  }
});

// -------- GET TASKS --------
router.get("/all", auth, async (req, res) => {
  try {
    const data = await Task.findOne({ username: req.session.user });
    res.json(data.tasks);
  } catch (err) {
    res.status(500).send("Error getting tasks ❌");
  }
});

// -------- DELETE ALL --------
router.delete("/clear", auth, async (req, res) => {
  try {
    await Task.updateOne({ username: req.session.user }, { $set: { tasks: [] } });
    res.send("All tasks deleted 🗑️");
  } catch (err) {
    res.status(500).send("Error deleting ❌");
  }
});

module.exports = router;
