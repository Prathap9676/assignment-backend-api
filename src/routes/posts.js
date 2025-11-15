const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  getPosts,
  getPost,
  createPost,
  updatePost,
  deletePost
} = require('../controllers/postController');
const { protect } = require('../middleware/auth');
const { optionalAuth } = require('../middleware/optionalAuth');

// Validation rules
const createPostValidation = [
  body('title')
    .trim()
    .notEmpty().withMessage('Title is required')
    .isLength({ max: 200 }).withMessage('Title cannot be more than 200 characters'),
  body('content')
    .trim()
    .notEmpty().withMessage('Content is required'),
  body('tags')
    .optional()
    .isArray().withMessage('Tags must be an array'),
  body('isPublished')
    .optional()
    .isBoolean().withMessage('isPublished must be a boolean')
];

const updatePostValidation = [
  body('title')
    .optional()
    .trim()
    .isLength({ max: 200 }).withMessage('Title cannot be more than 200 characters'),
  body('content')
    .optional()
    .trim(),
  body('tags')
    .optional()
    .isArray().withMessage('Tags must be an array'),
  body('isPublished')
    .optional()
    .isBoolean().withMessage('isPublished must be a boolean')
];

// Public routes (with optional authentication)
router.get('/', optionalAuth, getPosts);
router.get('/:id', optionalAuth, getPost);

// Protected routes
router.use(protect);
router.post('/', createPostValidation, createPost);
router.put('/:id', updatePostValidation, updatePost);
router.delete('/:id', deletePost);

module.exports = router;

