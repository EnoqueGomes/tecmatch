import { Router } from 'express';
import { requireAuth, requireRole } from '../../middlewares/auth.middleware';
import { asyncHandler } from '../../utils/asyncHandler';
import { createRateLimiter } from '../../middlewares/rateLimit.middleware';
import { validate } from '../../middlewares/validate.middleware';
import { createLeadController, listLeadsController } from './lead.controller';
import { createLeadSchema } from './lead.schema';

const router = Router();

// Pública: empresas interessadas no serviço gerenciado não precisam de conta.
// No máximo 10 envios por hora por IP, para ninguém lotar a lista de contatos.
router.post(
  '/',
  createRateLimiter({
    windowMs: 60 * 60 * 1000,
    max: 10,
    message: 'Muitos envios em pouco tempo. Tente novamente mais tarde ou fale conosco pelo WhatsApp.',
  }),
  validate(createLeadSchema),
  asyncHandler(createLeadController),
);

// Só o admin vê a lista de interessados.
router.get('/', requireAuth, requireRole('ADMIN'), asyncHandler(listLeadsController));

export default router;
