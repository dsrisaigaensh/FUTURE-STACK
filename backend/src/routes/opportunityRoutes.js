import express from 'express';
import {
  getOpportunities,
  getOpportunity,
  createOpportunity,
  updateOpportunity,
  deleteOpportunity,
  getAnalytics,
} from '../controllers/opportunityController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(protect);

router.get('/', getOpportunities);
router.post('/', createOpportunity);
router.get('/analytics', getAnalytics);
router.get('/:id', getOpportunity);
router.patch('/:id', updateOpportunity);
router.delete('/:id', deleteOpportunity);

export default router;
