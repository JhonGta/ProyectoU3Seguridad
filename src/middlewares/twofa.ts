import { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';
import { config } from '../config/env';

// Genera un secreto 2FA simple (debes usar una lib real en producción)
export function generate2FASecret(username: string) {
  return crypto.createHmac('sha256', config.TWOFA_SECRET || 'default').update(username).digest('hex').slice(0, 6);
}

export function verify2FAToken(username: string, token: string) {
  const expected = generate2FASecret(username);
  return token === expected;
}

export function twoFAMiddleware(req: Request, res: Response, next: NextFunction) {
  // Aquí podrías validar el 2FA en endpoints protegidos
  next();
}
