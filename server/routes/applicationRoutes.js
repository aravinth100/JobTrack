import { Router } from 'express';
import {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication,
  getApplicationStats,
} from '../controllers/applicationController.js';

const router = Router();

// Register /stats before /:id so "stats" is not treated as an :id parameter
router.get('/stats', getApplicationStats);

router.route('/').post(createApplication).get(getApplications);

router
  .route('/:id')
  .get(getApplicationById)
  .put(updateApplication)
  .delete(deleteApplication);

export default router;
