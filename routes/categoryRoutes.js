// routes/categoryRoutes.js
const express = require('express');
const router = express.Router();
const { createCategory, getCategories } = require('../controllers/categoryController');
const { protect } = require('../middleware/authMiddleware');

// Everyone can view categories, but only logged-in users can create them
router.route('/').get(getCategories).post(protect, createCategory);

module.exports = router;