const bcrypt = require("bcrypt");
const db = require("../models");
const user = require("../models/user");
const { where } = require("sequelize");

const User = db.User;

exports.signupUser = async (req, res) => {
  try {
    const { username, password } = req.body;
    const existingUser = await User.findOne({
      where: { username },
    });
    if (existingUser) {
      return res.status(400).json({ message: " Email Already Exisist" });
    }
    const hash = await bcrypt.hash(password, 10);
    await User.create({
      username,
      password: hash,
    });
    return res.status(201).json({ message: " New User Created" });
  } catch (err) {
    res.status(500).json(err);
  }
};

exports.signInUser = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({
      where: { username },
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const valid = await bcrypt.compare(password, user.password);

    if (!valid) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    res.json({
      success: true,
      message: "Login successful",
      user: {
        id: user.id,
        username: user.username,
      },
    });
  } catch (err) {
    res.status(500).json(err);
  }
};
