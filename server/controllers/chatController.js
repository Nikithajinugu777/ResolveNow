const Message = require('../models/Message');
const User = require('../models/User');

// 1. Send a Message - sender from token
exports.sendMessage = async (req, res) => {
    try {
        const { complaintId, message } = req.body;
        const senderId = req.user.id;
        const user = await User.findById(senderId).select('name');
        const senderName = user?.name || 'User';
        const newMessage = new Message({
            complaintId,
            senderId,
            senderName,
            message
        });

        await newMessage.save();
        res.status(201).json(newMessage);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 2. Get Messages for a specific Complaint
exports.getMessages = async (req, res) => {
    try {
        const messages = await Message.find({ complaintId: req.params.complaintId })
                                      .sort({ createdAt: 1 }); // Oldest first
        res.json(messages);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};