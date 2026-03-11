import { Router } from 'express';
import { protect } from '../middleware/auth';
import { getAnalytics } from '../controllers/analyticsController';

const router = Router();

router.get('/', protect, getAnalytics);

export default router;
