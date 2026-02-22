// server/index.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// Basic Route for Testing
app.get('/', (req, res) => {
    res.send("ResolveNow Server is Running...");
});

// Database Connection
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/resolveNow";

mongoose.connect(MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected Successfully"))
    .catch(err => console.log("❌ MongoDB Connection Error:", err));

    // Import Routes
const authRoutes = require('./routes/authRoutes');

// Use Routes
app.use('/api/auth', authRoutes);

// Import Complaint Routes
const complaintRoutes = require('./routes/complaintRoutes');

// Use Complaint Routes
app.use('/api/complaints', complaintRoutes);

// Import Chat Routes
const chatRoutes = require('./routes/chatRoutes');

// Use Chat Routes
app.use('/api/chat', chatRoutes);

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});