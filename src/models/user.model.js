const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: String,
  password: String,
  email: { type: String, unique: true },
});

const user = mongoose.model("user", userSchema);

module.exports = user;
