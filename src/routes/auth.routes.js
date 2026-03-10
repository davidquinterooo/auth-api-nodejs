import { Router } from 'express';
import { registro, login, perfil } from '../controllers/auth.controller.js';
import { proteger } from '../middlewares/auth.js';
import { validarRegistro, validarLogin } from '../middlewares/validar.js';

const router = Router();

// Rutas públicas (no necesitan token)
router.post('/registro', validarRegistro, registro);
router.post('/login', validarLogin, login);

// Rutas protegidas (necesitan token)
router.get('/perfil', proteger, perfil);

export default router;