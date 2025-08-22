const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  username: { type: String, required: true },
  tasks: { type: [String], default: [] }
});

module.exports = mongoose.model("Task", taskSchema);
