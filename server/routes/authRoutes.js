const express = require('express');
const router = express.Router();
const { register, login, getAgents } = require('../controllers/authController');
const { auth, requireAdmin } = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.get('/agents', auth, requireAdmin, getAgents);

module.exports = router;