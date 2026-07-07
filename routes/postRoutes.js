// routes/postRoutes.js
const express = require('express');
const router = express.Router();
const {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
} = require('../controllers/postController');
const { protect } = require('../middleware/authMiddleware');

const upload = require('../middleware/uploadMiddleware');

// /api/posts
router.route('/')
  .get(getPosts)          // Public: view all posts
  .post(protect,upload.single('image') ,createPost); // Private: only logged-in users can create

// /api/posts/:id
router.route('/:id')
  .get(getPostById)       // Public: view single post
  .put(protect, updatePost)   // Private: only author can update
  .delete(protect, deletePost); // Private: only author can delete

module.exports = router;