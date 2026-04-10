const express = require("express");
const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

const router = express.Router();

// Handle post creation logic here
router.post("/create", async (req, res) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }
  //yaha pa token verify karna hai
  // agar token valid hai to post create karna hai
  //agar token invalid hai to error message bhejna hai

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await userModel.findById({ _id: decoded.Id });

    console.log(user);
  } catch (err) {
    return res.status(401).json({
      message: "Token is invalid",
    });
  }
});

module.exports = router;
