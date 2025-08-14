"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProfile = void 0;
const getProfile = async (req, res) => {
    // Aquí deberías obtener el perfil del usuario autenticado
    return res.status(200).json({ message: 'Perfil de usuario (implementa lógica real)' });
};
exports.getProfile = getProfile;
