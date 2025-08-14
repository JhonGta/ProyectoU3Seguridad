import { Router } from 'express';
import { login, verify2FA, register } from '../controllers/authController';

const router = Router();

router.post('/login', login);
router.post('/2fa', verify2FA);
router.post('/register', register);

export default router;
