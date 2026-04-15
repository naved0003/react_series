import { Router } from 'express';
import { getAnalytics, track } from '../controllers/analyticsController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.post('/track', track);
router.get('/', requireAuth, getAnalytics);

export default router;
