import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import authRoutes from './routes/auth.routes.js';
import productoRoutes from './routes/producto.routes.js';
import { AppError } from './utils/AppError.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Rutas
app.get('/', (req, res) => {
  res.json({ mensaje: 'API Auth funcionando 🔐' });
});

app.use('/api/auth', authRoutes);
app.use('/api/productos', productoRoutes)

// 404
app.use((req, res, next) => {
  next(new AppError(`Ruta ${req.method} ${req.url} no encontrada`, 404));
});

// Error handler
app.use(errorHandler);

export default app;