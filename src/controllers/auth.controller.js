import bcrypt from "bcryptjs"
import jwt from 'jsonwebtoken'
import { config } from '../config/config.js'
import { AppError } from '../utils/AppError.js'
import { catchAsync } from '../utils/catchAsync.js'

//Base de datos temporal
let usuarios=[];
//Funcion helper para generar token
const generarToken=(usuario)=>{
    return jwt.sign(
        { id:usuario.id, rol:usuario.rol},
        config.jwt.secret, 
        { expiresIn:config.jwt.expiresIn }
    )
}
// =============================================
// REGISTRO
// =============================================
export const registro = catchAsync(async(req,res)=>{
    const { nombre,email,password } = req.body;
    // 1. Verificar que no exista
    const existe = usuarios.find(user=>user.email===email);
    if(existe){
        throw new AppError('Email ya esta registrado', 400);
    }
    // 2. Hashear la contraseña
    const passwordHash = await bcrypt.hash(password,12);
    // 3. Crear usuario (NUNCA guardar password plano)
    const nuevoUsuario = {
        id:usuarios.length+1,
        nombre,
        email,
        password:passwordHash,
        rol:usuarios.length===0?'admin':'usuario'
    }

    usuarios.push(nuevoUsuario);
    // 4. Generar token
    const token = generarToken(nuevoUsuario);
    // 5. Responder (SIN enviar el password)
    res.status(201).json({
        exito:true,
        mensaje:'Usuario registrado',
        token,
        usuario: {
            id:nuevoUsuario.id,
            nombre:nuevoUsuario.nombre,
            email:nuevoUsuario.email,
            rol:nuevoUsuario.rol
        }
    })
})
// =============================================
// LOGIN
// =============================================
export const login = catchAsync(async(req,res)=>{
    const { email, password } = req.body;
    // 1. Buscar usuario por email
    const usuario = usuarios.find(user=>user.email===email);
    if(!usuario){
        throw new AppError('Email o contraseña incorrecto')
    // Mensaje genérico a propósito → no decimos si el email
    // no existe o si la contraseña es incorrecta
    // (por seguridad)
    }

    // 2. Comparar contraseñas
    const passwordValido=await bcrypt.compare(password,usuario.password);
    if(!passwordValido){
        throw new AppError('Email o contraseña incorrecto',401);
    }

    // 3. Generar token
    const token=generarToken(usuario);

    // 4. Responder
    res.json({
        exito:true,
        mensaje:'Login exitoso',
        token,
        usuario:{
            id:usuario.id,
            nombre:usuario.nombre,
            email:usuario.email,
            rol:usuario.rol
        }
    })  
})

export const perfil = catchAsync(async(req,res)=>{
    // req.usuario viene del middleware proteger
    const usuario=usuarios.find(user=>user.id===req.usuario.id);
    if(!usuario){
        throw new AppError('Usuario no encontrado', 404);
    }

    res.json({
        exito:true,
        datos:{
            id:usuario.id,
            nombre:usuario.nombre,
            email:usuario.email,
            rol:usuario.rol
        }
    })
})
