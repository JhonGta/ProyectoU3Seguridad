"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generate2FASecret = generate2FASecret;
exports.verify2FAToken = verify2FAToken;
exports.twoFAMiddleware = twoFAMiddleware;
const crypto_1 = __importDefault(require("crypto"));
const env_1 = require("../config/env");
// Genera un secreto 2FA simple (debes usar una lib real en producción)
function generate2FASecret(username) {
    return crypto_1.default.createHmac('sha256', env_1.config.TWOFA_SECRET || 'default').update(username).digest('hex').slice(0, 6);
}
function verify2FAToken(username, token) {
    const expected = generate2FASecret(username);
    return token === expected;
}
function twoFAMiddleware(req, res, next) {
    // Aquí podrías validar el 2FA en endpoints protegidos
    next();
}
