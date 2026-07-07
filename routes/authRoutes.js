// routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUserProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
// Define authentication routes
router.post('/register', registerUser);
router.post('/login', loginUser);

// Private/Protected route
router.get('/profile', protect, getUserProfile);

module.exports = router;