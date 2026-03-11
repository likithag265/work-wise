import { Router } from 'express';
import { getPosts, getPostBySlug, createPost, updatePost, deletePost } from '../controllers/postController';
import { protect } from '../middleware/auth';
import { body } from 'express-validator';

const router = Router();

// Validation rules for creating/updating posts
const postValidation = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('slug').trim().notEmpty().withMessage('Slug is required'),
  body('excerpt').trim().notEmpty().withMessage('Excerpt is required'),
  body('content').trim().notEmpty().withMessage('Content is required'),
];

// Public routes
router.get('/', getPosts);
router.get('/:slug', getPostBySlug);

// Protected routes (admin only)
router.post('/', protect, postValidation, createPost);
router.put('/:id', protect, postValidation, updatePost);
router.delete('/:id', protect, deletePost);

export default router;
