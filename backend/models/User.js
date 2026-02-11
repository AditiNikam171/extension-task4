const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: String,
  password: String,
  blockedSites: [String]
});

module.exports = mongoose.model("User", userSchema);
