import { Request, Response } from 'express';

export const getProfile = async (req: Request, res: Response) => {
  // Aquí deberías obtener el perfil del usuario autenticado
  return res.status(200).json({ message: 'Perfil de usuario (implementa lógica real)' });
};
