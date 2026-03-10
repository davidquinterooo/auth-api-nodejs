import { AppError } from '../utils/AppError.js';

export const validarRegistro = (req, res, next) => {
  const { nombre, email, password } = req.body;
  const errores = [];

  if (!nombre || nombre.trim() === '') {
    errores.push('Nombre es obligatorio');
  }

  if (!email || email.trim() === '') {
    errores.push('Email es obligatorio');
  } else if (!email.includes('@')) {
    errores.push('Email debe ser válido');
  }

  if (!password) {
    errores.push('Password es obligatorio');
  } else {
    if (password.length < 6) {
      errores.push('Password debe tener al menos 6 caracteres');
    }
    if (!/[A-Z]/.test(password)) {
      errores.push('Password debe tener al menos una mayúscula');
    }
    if (!/[0-9]/.test(password)) {
      errores.push('Password debe tener al menos un número');
    }
  }

  if (errores.length > 0) {
    throw new AppError(`Datos inválidos: ${errores.join(', ')}`, 400);
  }

  next();
};

export const validarLogin = (req, res, next) => {
  const { email, password } = req.body;
  const errores = [];

  if (!email || email.trim() === '') {
    errores.push('Email es obligatorio');
  }
  if (!password || password.trim() === '') {
    errores.push('Password es obligatorio');
  }

  if (errores.length > 0) {
    throw new AppError(`Datos inválidos: ${errores.join(', ')}`, 400);
  }

  next();
};