const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/authDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// User Schema
const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String
});

const User = mongoose.model("User", UserSchema);

// Register Route
app.post("/register", async (req, res) => {

  const { name, email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = new User({
    name,
    email,
    password: hashedPassword
  });

  await user.save();

  res.json({
    message: "User Registered Successfully"
  });

});

// Login Route
app.post("/login", async (req, res) => {

  const { email, password } = req.body;

  // Fixed Login Credentials
  if (
    email === "akshatraj120505@gmail.com" &&
    password === "sakshi123"
  ) {

    const token = jwt.sign(
      { email: email },
      "secretkey"
    );

    return res.json({
      token,
      name: "Akshat Raj"
    });

  }

  return res.status(400).json({
    message: "Invalid Credentials"
  });

});

// Protected Route
app.get("/profile", (req, res) => {

  res.json({
    message: "Welcome Akshat Raj"
  });

});

// Start Server
app.listen(5000, () => {

  console.log("Server running on port 5000");

});