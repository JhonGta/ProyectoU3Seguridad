import { Request, Response, NextFunction } from 'express';

// Control de acceso ABAC (muy básico, personaliza según tus atributos)
export function applyABAC(req: Request, res: Response, next: NextFunction) {
  // Ejemplo: solo permite acceso si el usuario tiene un atributo específico
  // if (req.user && req.user.role === 'admin') { next(); } else { res.status(403).json({ message: 'Acceso denegado' }); }
  next();
}
