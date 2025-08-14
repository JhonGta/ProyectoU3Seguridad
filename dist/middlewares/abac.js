"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyABAC = applyABAC;
// Control de acceso ABAC (muy básico, personaliza según tus atributos)
function applyABAC(req, res, next) {
    // Ejemplo: solo permite acceso si el usuario tiene un atributo específico
    // if (req.user && req.user.role === 'admin') { next(); } else { res.status(403).json({ message: 'Acceso denegado' }); }
    next();
}
