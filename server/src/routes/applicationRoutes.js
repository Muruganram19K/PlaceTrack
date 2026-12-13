import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { list, create, update, remove } from '../controllers/applicationController.js';

const router = Router();
router.use(requireAuth);
router.route('/').get(list).post(create);
router.route('/:id').patch(update).delete(remove);
export default router;