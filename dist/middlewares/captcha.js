"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateCaptcha = generateCaptcha;
exports.verifyCaptcha = verifyCaptcha;
exports.captchaMiddleware = captchaMiddleware;
// Simple captcha: suma aleatoria
function generateCaptcha() {
    const a = Math.floor(Math.random() * 10);
    const b = Math.floor(Math.random() * 10);
    return { question: `${a} + ${b} = ?`, answer: (a + b).toString() };
}
function verifyCaptcha(req) {
    // Implementa la verificación real según tu frontend
    return true;
}
function captchaMiddleware(req, res, next) {
    // Aquí podrías validar el captcha en cada request sensible
    next();
}
