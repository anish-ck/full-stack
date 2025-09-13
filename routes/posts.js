const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { createPost, getPosts, updatePost, deletePost } = require('../controllers/postController');

// GET /posts - public
router.get('/', getPosts);

// POST /posts - protected
router.post('/', auth, createPost);

// PUT /posts/:id - protected
router.put('/:id', auth, updatePost);

// DELETE /posts/:id - protected
router.delete('/:id', auth, deletePost);

module.exports = router;
