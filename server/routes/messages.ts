import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import { getMessages, getMessage, deleteMessage, updateMessageStatus } from '../controllers/messageController';
import { protect } from '../middleware/auth';

const router = Router();

router.get('/', protect, getMessages);
router.get('/:id', protect, getMessage);
router.delete('/:id', protect, deleteMessage);
router.put('/:id/status', protect, updateMessageStatus);

export default router;
