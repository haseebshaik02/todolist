const express = require("express");
const session = require("express-session");
const path = require("path");
require("dotenv").config();

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use(session({
  secret: process.env.SESSION_SECRET || "defaultsecret",
  resave: false,
  saveUninitialized: false,
  rolling: true,
  cookie: {
    secure: false, // set true if https
    httpOnly: true,
    maxAge: 1000 * 60 * 5
  }
}));

// Connect DB
require("./configs/connectdb");

// Routes
const logsRoute = require("./routes/logs");
const tasksRoute = require("./routes/tasks");

app.use("/logs", logsRoute);
app.use("/tasks", tasksRoute);

// Default
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "login.html"));
});

const PORT = process.env.port || 3000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
