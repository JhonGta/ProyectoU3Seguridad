"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = exports.verify2FA = exports.login = void 0;
const captcha_1 = require("../middlewares/captcha");
const twofa_1 = require("../middlewares/twofa");
const login = async (req, res) => {
    // Aquí iría la lógica de autenticación básica (usuario/contraseña)
    // Verifica Captcha
    if (!(0, captcha_1.verifyCaptcha)(req)) {
        return res.status(400).json({ message: 'Captcha inválido' });
    }
    // Genera y envía código 2FA
    const secret = (0, twofa_1.generate2FASecret)(req.body.username);
    // Aquí deberías enviar el código 2FA al usuario (por email, app, etc.)
    return res.status(200).json({ message: '2FA requerido', secret });
};
exports.login = login;
const verify2FA = async (req, res) => {
    const { username, token } = req.body;
    if ((0, twofa_1.verify2FAToken)(username, token)) {
        // Aquí deberías generar y devolver el JWT o sesión
        return res.status(200).json({ message: 'Autenticación exitosa' });
    }
    return res.status(401).json({ message: '2FA inválido' });
};
exports.verify2FA = verify2FA;
const register = async (req, res) => {
    // Aquí iría la lógica de registro de usuario
    return res.status(201).json({ message: 'Usuario registrado (implementa lógica real)' });
};
exports.register = register;
