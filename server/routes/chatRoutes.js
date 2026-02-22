const express = require('express');
const router = express.Router();
const { sendMessage, getMessages } = require('../controllers/chatController');
const { auth } = require('../middleware/auth');

router.post('/send', auth, sendMessage);
router.get('/:complaintId', auth, getMessages);

module.exports = router;