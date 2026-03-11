import { Router } from 'express';
import { getSubscribers, createSubscriber, deleteSubscriber, unsubscribe, exportSubscribers } from '../controllers/subscriberController';
import { protect } from '../middleware/auth';
import { body } from 'express-validator';

const router = Router();

// Validation for subscriber creation
const subscribeValidation = [
  body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email'),
];

// Public routes
router.post('/', subscribeValidation, createSubscriber);
router.post('/unsubscribe', unsubscribe);

// Protected admin routes
router.get('/', protect, getSubscribers);
router.delete('/:id', protect, deleteSubscriber);
router.get('/export', protect, exportSubscribers);

export default router;
