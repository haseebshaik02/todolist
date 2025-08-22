const mongoose = require("mongoose");
require("dotenv").config();

async function connectDB() {
  try {
    await mongoose.connect(process.env.mongourl);
    console.log("✅ MongoDB Connected");
  } catch (err) {
    console.error("❌ MongoDB Error", err);
    process.exit(1);
  }
}
connectDB();

module.exports = mongoose;
