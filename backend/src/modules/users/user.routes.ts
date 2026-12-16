import { Router } from 'express';
import { requireAuth } from '../../middlewares/auth.middleware';
import { validate } from '../../middlewares/validate.middleware';
import { asyncHandler } from '../../utils/asyncHandler';
import {
  getUserController,
  updateMeController,
  userReviewsController,
} from './user.controller';
import { updateMeSchema } from './user.schema';

const router = Router();

router.patch('/me', requireAuth, validate(updateMeSchema), asyncHandler(updateMeController));
router.get('/:id/reviews', asyncHandler(userReviewsController));
// Nome e cidade de outro usuário só para quem está logado (não fica aberto na internet).
router.get('/:id', requireAuth, asyncHandler(getUserController));

export default router;
