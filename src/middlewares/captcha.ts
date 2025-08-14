import { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';
import { config } from '../config/env';

// Simple captcha: suma aleatoria
export function generateCaptcha() {
  const a = Math.floor(Math.random() * 10);
  const b = Math.floor(Math.random() * 10);
  return { question: `${a} + ${b} = ?`, answer: (a + b).toString() };
}

export function verifyCaptcha(req: Request): boolean {
  // Implementa la verificación real según tu frontend
  return true;
}

export function captchaMiddleware(req: Request, res: Response, next: NextFunction) {
  // Aquí podrías validar el captcha en cada request sensible
  next();
}
