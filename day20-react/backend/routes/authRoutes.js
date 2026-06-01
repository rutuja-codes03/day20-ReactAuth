const express = require("express");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const router = express.Router();

let users = [];

router.post("/signup", async (req, res) => {

  const { name, email, password } = req.body;

  const hashedPassword =
    await bcrypt.hash(password, 10);

  users.push({
    name,
    email,
    password: hashedPassword,
  });

  res.json({
    message: "Signup successful",
  });

});

router.post("/login", async (req, res) => {

  const { email, password } = req.body;

  const user = users.find(
    u => u.email === email
  );

  if (!user) {

    return res.status(400).json({
      message: "User not found",
    });

  }

  const isMatch =
    await bcrypt.compare(
      password,
      user.password
    );

  if (!isMatch) {

    return res.status(400).json({
      message: "Wrong password",
    });

  }

  const token = jwt.sign(
    { email: user.email },
    "secretkey"
  );

  res.json({
    token,
    user,
  });

});

module.exports = router;