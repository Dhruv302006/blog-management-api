// controllers/postController.js
const Post = require('../models/postModel');

// @desc    Create new post
// @route   POST /api/posts
// @access  Private
const createPost = async (req, res, next) => {
  try {
    const { title, description, category } = req.body;

    if (!title || !description || !category) {
      res.status(400);
      throw new Error('Please add all required fields');
    }

    // Check if an image was uploaded by multer
    let imagePath = '';
    if (req.file) {
      // Normalize path backslashes to forward slashes for URL friendliness
      imagePath = req.file.path.replace(/\\/g, '/'); 
    }

    const post = await Post.create({
      title,
      description,
      category,
      image: imagePath, // <-- Store the file path in the database
      author: req.user._id, // Set automatically from the protect middleware
    });

    res.status(201).json(post);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all posts (with Search, Pagination & Category Population)
// @route   GET /api/posts
// @access  Public
const getPosts = async (req, res, next) => {
  try {
    // 1. Search Logic (Using Regular Expressions)
    const keyword = req.query.search
      ? {
          $or: [
            { title: { $regex: req.query.search, $options: 'i' } },
            { description: { $regex: req.query.search, $options: 'i' } },
          ],
        }
      : {};

    // 2. Pagination Logic
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const totalPosts = await Post.countDocuments({ ...keyword });
    
    // 3. Fetch Posts & Populate Author/Category names instead of just IDs
    const posts = await Post.find({ ...keyword })
      .populate('author', 'name email')
      .populate('category', 'name')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 }); // Newest posts first

    res.json({
      posts,
      page,
      pages: Math.ceil(totalPosts / limit),
      totalPosts,
      limit,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single post by ID
// @route   GET /api/posts/:id
// @access  Public
const getPostById = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('author', 'name email')
      .populate('category', 'name');

    if (!post) {
      res.status(404);
      throw new Error('Post not found');
    }

    res.json(post);
  } catch (error) {
    next(error);
  }
};

// @desc    Update post
// @route   PUT /api/posts/:id
// @access  Private
const updatePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      res.status(404);
      throw new Error('Post not found');
    }

    // Authorization check: Make sure logged-in user matches the post author
    if (post.author.toString() !== req.user._id.toString()) {
      res.status(403); // Forbidden
      throw new Error('User not authorized to update this post');
    }

    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json(updatedPost);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete post
// @route   DELETE /api/posts/:id
// @access  Private
const deletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      res.status(404);
      throw new Error('Post not found');
    }

    // Authorization check: Only the author can delete
    if (post.author.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('User not authorized to delete this post');
    }

    await post.deleteOne();
    res.json({ message: 'Post removed successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
};