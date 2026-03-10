import { AppError } from '../utils/AppError.js';
import { catchAsync } from '../utils/catchAsync.js';

let productos = [
  { id: 1, nombre: 'Laptop', precio: 999.99, categoria: 'electrónica', stock: 15 },
  { id: 2, nombre: 'Mouse', precio: 29.99, categoria: 'electrónica', stock: 100 },
  { id: 3, nombre: 'Camisa', precio: 35.00, categoria: 'ropa', stock: 50 }
];

// CON catchAsync (forma limpia):
export const obtenerProductos = catchAsync(async (req, res) => {
  let resultado = [...productos];

  if (req.query.categoria) {
    resultado = resultado.filter(
      p => p.categoria.toLowerCase() === req.query.categoria.toLowerCase()
    );
  }

  res.json({
    exito: true,
    total: resultado.length,
    datos: resultado
  });
});

export const obtenerProductoPorId = catchAsync(async (req, res) => {
  const id = parseInt(req.params.id);
  const producto = productos.find(p => p.id === id);

  if (!producto) {
    // En vez de res.status(404).json(...)
    // Lanzamos AppError y el errorHandler se encarga
    throw new AppError('Producto no encontrado', 404);
  }

  res.json({ exito: true, datos: producto });
});

export const crearProducto = catchAsync(async (req, res) => {
  const nuevoProducto = {
    id: productos.length > 0 ? productos[productos.length - 1].id + 1 : 1,
    ...req.body
  };

  productos.push(nuevoProducto);

  res.status(201).json({
    exito: true,
    mensaje: 'Producto creado',
    datos: nuevoProducto
  });
});

export const actualizarProducto = catchAsync(async (req, res) => {
  const id = parseInt(req.params.id);
  const index = productos.findIndex(p => p.id === id);

  if (index === -1) {
    throw new AppError('Producto no encontrado', 404);
  }

  productos[index] = { ...productos[index], ...req.body };

  res.json({
    exito: true,
    mensaje: 'Producto actualizado',
    datos: productos[index]
  });
});

export const eliminarProducto = catchAsync(async (req, res) => {
  const id = parseInt(req.params.id);
  const index = productos.findIndex(p => p.id === id);

  if (index === -1) {
    throw new AppError('Producto no encontrado', 404);
  }

  const eliminado = productos.splice(index, 1);

  res.json({
    exito: true,
    mensaje: 'Producto eliminado',
    datos: eliminado[0]
  });
});