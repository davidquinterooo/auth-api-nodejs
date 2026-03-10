import { config } from '../config/config.js';

export const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.message = err.message || 'Error interno del servidor';

  console.error('ERROR:', err.message);

  if (config.nodeEnv === 'development') {
    res.status(err.statusCode).json({
      exito: false,
      mensaje: err.message,
      stack: err.stack
    });
  } else {
    res.status(err.statusCode).json({
      exito: false,
      mensaje: err.statusCode === 500 ? 'Error del servidor' : err.message
    });
  }
};