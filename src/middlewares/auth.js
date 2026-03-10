import jwt from "jsonwebtoken";
import { config } from "../config/config.js";
import { AppError } from "../utils/AppError.js";

// =============================================
// PROTEGER - Verificar que el usuario tiene token válido
// =============================================
export const proteger = (req,res,next)=>{
    //1.Obtener token del header
    //El cliente envía: Authorization: Bearer eyJhbGc...
    const authHeader = req.headers.authorization;
    console.log('🔍 Header recibido:', authHeader);

    if(!authHeader || !authHeader.startsWith('Bearer ')){
        throw new AppError('No autorizado. debes iniciar sesion',401);
    } 
    // 2. Extraer solo el token (quitar "Bearer ")
    const token = authHeader.split(' ')[1];
    //  "Bearer eyJhbGc..." → ["Bearer", "eyJhbGc..."] → [1] = "eyJhbGc..."

    // 3. Verificar el token
    try{
        const decoded = jwt.verify(token, config.jwt.secret);
        // / decoded = { id: 1, rol: 'admin', iat: ..., exp: ... }
        // 4. Agregar datos del usuario al request
        req.usuario=decoded;
        next();
    }catch (error){
        if(error.name === 'TokenExpiredError'){
            throw new AppError('token.expirado. Inicia sesion de nuevo', 401)  
        }
        throw new AppError("Token invalido",401)
    }
}

// SOLO ADMIN - Verificar rol de administrador
// =============================================
export const soloAdmin = (req, res, next) => {
  // Este middleware SIEMPRE va después de proteger
  // porque necesita req.usuario que proteger agrega

  if (req.usuario.rol !== 'admin') {
    throw new AppError('Solo administradores pueden hacer esto', 403);
  }

  next();
};