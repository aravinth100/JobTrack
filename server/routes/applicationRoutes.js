import { Router } from 'express';
import {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication,
  getApplicationStats,
} from '../controllers/applicationController.js';
import { authenticate } from '../middleware/authMiddleware.js';

const router = Router();

// Apply auth middleware to all application routes
router.use(authenticate);

// Register /stats before /:id so "stats" is not treated as an :id parameter
router.get('/stats', getApplicationStats);

router.route('/').post(createApplication).get(getApplications);

router
  .route('/:id')
  .get(getApplicationById)
  .put(updateApplication)
  .delete(deleteApplication);

export default router;
