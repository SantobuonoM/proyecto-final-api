import * as service from '../services/auth.service.js';

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const token = await service.authenticate(email, password);
    if (!token) return res.status(401).json({ error: 'Credenciales inválidas' });
    res.json({ token: `Bearer ${token}` });
  } catch (err) {
    next(err);
  }
}
