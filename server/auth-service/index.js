const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to Celeste Studio MongoDB Cluster!'))
  .catch((err) => console.error('❌ Database connection error:', err.message));

// ==========================================
// 1. REGISTRATION ROUTE (With Admin Trick)
// ==========================================
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: "Please fill out all fields." });

    let userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: "An account with this email already exists." });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 👑 THE ADMIN TRICK: Automatically make this specific email the Admin!
    const userRole = email === 'admin@celeste.com' ? 'admin' : 'user';

    const newUser = new User({ 
      name, 
      email, 
      password: hashedPassword,
      role: userRole 
    });
    
    await newUser.save();

    res.status(201).json({
      success: true,
      message: "User registered successfully!",
      user: { id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role }
    });
  } catch (error) {
    console.error("❌ Registration Error:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// ==========================================
// 2. LOGIN ROUTE (Injects Role into Token)
// ==========================================
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "Please provide both email and password." });

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid email or password." });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid email or password." });

    // 🔒 PACK THE ROLE INTO THE SECURITY TOKEN
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({
      success: true,
      message: "Login successful!",
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });

  } catch (error) {
    console.error("❌ Login Error:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

const PORT = process.env.PORT || 5001;

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => console.log(`🚀 Auth Microservice is listening on port ${PORT}`));
}

module.exports = app;