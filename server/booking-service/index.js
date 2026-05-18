const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/celeste-studio')
  .then(() => console.log('✅ Booking Service connected to MongoDB!'))
  .catch((err) => console.error('❌ Database connection error:', err.message));

const BookingSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  userName: { type: String, required: true },
  className: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});
const Booking = mongoose.model('Booking', BookingSchema);

// SECURITY MIDDLEWARE
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ message: "Access Denied. No session token found." });

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified; // Contains { id, role }
    next(); 
  } catch (error) {
    res.status(403).json({ message: "Invalid or expired session token." });
  }
};

// ROUTE A: Create a booking (Any logged-in user)
app.post('/api/bookings/create', authenticateToken, async (req, res) => {
  try {
    const { userName, className, date, time } = req.body;
    if (!userName || !className || !date || !time) return res.status(400).json({ message: "Missing details." });

    const newBooking = new Booking({ userId: req.user.id, userName, className, date, time });
    await newBooking.save();

    res.status(201).json({ success: true, message: `🎯 Spot reserved for ${className}!`, booking: newBooking });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// ROUTE B: Get my bookings (Any logged-in user)
app.get('/api/bookings/my-bookings', authenticateToken, async (req, res) => {
  try {
    const userBookings = await Booking.find({ userId: req.user.id });
    res.json(userBookings);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// ==========================================
// ROUTE C: GET ALL BOOKINGS (ADMIN ONLY!)
// ==========================================
app.get('/api/bookings/all', authenticateToken, async (req, res) => {
  try {
    // THE BOUNCER: Check the role hidden inside the JWT token
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: "❌ Access Denied. You do not have Admin privileges." });
    }

    // If admin, fetch every single booking!
    const allBookings = await Booking.find().sort({ createdAt: -1 }); 
    res.json(allBookings);
    
  } catch (error) {
    console.error("❌ Admin Fetch Error:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

const PORT = process.env.PORT || 5002;
app.listen(PORT, () => console.log(`🚀 Booking Microservice is listening on port ${PORT}`));