const Complaint = require('../models/Complaint');

// 1. Submit a New Complaint (For John/Customer) - userId from token
exports.createComplaint = async (req, res) => {
    try {
        const { name, address, city, state, pincode, description } = req.body;
        const userId = req.user.id;
        
        const newComplaint = new Complaint({
            userId,
            name,
            address,
            city,
            state,
            pincode,
            description,
            status: 'Pending'
        });

        const savedComplaint = await newComplaint.save();
        res.status(201).json(savedComplaint);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 2. Get All Complaints (For Admin to see everything)
exports.getAllComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.find().populate('userId', 'name email');
        res.json(complaints);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 3. Get Complaints by Specific User (customer: own only; admin: any)
exports.getUserComplaints = async (req, res) => {
    try {
        const requestedUserId = req.params.userId;
        if (req.user.userType !== 'admin' && req.user.id !== requestedUserId) {
            return res.status(403).json({ msg: 'Not allowed to view this user\'s complaints' });
        }
        const complaints = await Complaint.find({ userId: requestedUserId });
        res.json(complaints);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 4. Get Complaints assigned to an Agent (agent: own only; admin: any agent)
exports.getAgentComplaints = async (req, res) => {
    try {
        const requestedAgentId = req.params.agentId;
        if (req.user.userType !== 'admin' && req.user.id !== requestedAgentId) {
            return res.status(403).json({ msg: 'Not allowed to view this agent\'s complaints' });
        }
        const complaints = await Complaint.find({ agentId: requestedAgentId })
            .populate('userId', 'name email');
        res.json(complaints);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 5. Update Complaint Status (For Agent/Admin)
exports.updateStatus = async (req, res) => {
    try {
        const { status, agentId } = req.body;
        const updatedComplaint = await Complaint.findByIdAndUpdate(
            req.params.id,
            { status, agentId },
            { new: true }
        );
        res.json(updatedComplaint);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};