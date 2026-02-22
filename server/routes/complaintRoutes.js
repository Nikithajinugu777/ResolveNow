const express = require('express');
const router = express.Router();
const { 
    createComplaint, 
    getAllComplaints, 
    getUserComplaints, 
    getAgentComplaints,
    updateStatus 
} = require('../controllers/complaintController');
const { auth, requireAdmin, requireAgentOrAdmin } = require('../middleware/auth');

// Customer: submit complaint (must be logged in)
router.post('/submit', auth, createComplaint);

// Admin: get all complaints
router.get('/all', auth, requireAdmin, getAllComplaints);

// Customer: get my complaints; allow if req.user.id === userId or admin
router.get('/user/:userId', auth, getUserComplaints);

// Agent: get complaints assigned to me
router.get('/agent/:agentId', auth, requireAgentOrAdmin, getAgentComplaints);

// Agent/Admin: update complaint status and assign agent
router.put('/update/:id', auth, requireAgentOrAdmin, updateStatus);

module.exports = router;