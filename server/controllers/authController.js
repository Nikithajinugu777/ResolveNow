const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    try {
        const { name, email, password, phone, userType } = req.body;
        
        // Check if user exists
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ msg: "User already exists" });

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        user = new User({ name, email, password: hashedPassword, phone, userType });
        await user.save();

        res.status(201).json({ msg: "User registered successfully" });
    } catch (err) {
        console.error("Registration Error:", err.message);
        res.status(500).json({ msg: err.message || "Server Error" });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ msg: "Invalid Credentials" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ msg: "Invalid Credentials" });

        // Create JWT Token
        const secret = process.env.JWT_SECRET || 'secret_key';
        const token = jwt.sign({ id: user._id, userType: user.userType }, secret, { expiresIn: '1h' });
        
        res.json({ token, user: { id: user._id, name: user.name, userType: user.userType } });
    } catch (err) {
        console.error("Login Error:", err.message);
        res.status(500).json({ msg: err.message || "Server Error" });
    }
};

exports.getAgents = async (req, res) => {
    try {
        const agents = await User.find({ userType: 'agent' }).select('_id name email');
        res.json(agents);
    } catch (err) {
        res.status(500).send("Server Error");
    }
};