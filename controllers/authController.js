const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { getUsersCollection } = require("../models/userModel");

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const users = getUsersCollection();

    // Check if email already exists
    const existing = await users.findOne({ email });
    if (existing) {
      return res.status(400).json({ error: "Email already registered" });
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    // Create user document
    const user = {
      name,
      email,
      passwordHash,
      contacts: [],
      createdAt: new Date(),
    };

    // Insert user into DB
    const result = await users.insertOne(user);

    // Generate JWT (force _id to string)
    const token = jwt.sign(
      { id: result.insertedId.toString(), email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // Return response
    res.status(201).json({
      token,
      user: {
        id: result.insertedId.toString(),
        name,
        email,
      },
    });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ error: "Registration failed" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const users = getUsersCollection();

    // Find user by email
    const user = await users.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    // Check password
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    // Generate JWT (force _id to string)
    const token = jwt.sign(
      { id: user._id.toString(), email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // Return response
    res.json({
      token,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Login failed" });
  }
};

module.exports = { register, login };
