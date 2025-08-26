import express from 'express';
import {
  createService,
  getAllServices,
  updateService,
  deleteService,
} from '../controllers/serviceController.js';

import { authenticate, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', authenticate, authorize('admin'), createService);
router.get('/', getAllServices);
router.put('/:id', authenticate, authorize('admin'), updateService);
router.delete('/:id', authenticate, authorize('admin'), deleteService);

export default router;