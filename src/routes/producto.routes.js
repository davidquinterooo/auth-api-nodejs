import { Router } from "express";
import { obtenerProductos, obtenerProductoPorId, 
    crearProducto, actualizarProducto, eliminarProducto } from '../controllers/producto.controller.js'
import { soloAdmin, proteger } from '../middlewares/auth.js'

const router = Router();

router.get('/',obtenerProductos);
router.get('/:id',obtenerProductoPorId);
router.post('/',proteger,crearProducto);
router.put('/:id',proteger,actualizarProducto);
router.delete('/:id',proteger,soloAdmin,eliminarProducto);

export default router;
