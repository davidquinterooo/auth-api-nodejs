import jwt, { decode } from 'jsonwebtoken'

const SECRET = 'mi_clave_secreta';
// ====== GENERAR TOKEN ======
const token = jwt.sign(
    {id:1, nombre:'David', rol:'admin'},// Payload (datos)
    SECRET,// Clave secreta
    {expiresIn: '7d'}// Opciones
)

console.log('Token: ', token)
// ====== VERIFICAR TOKEN ======
try{
    const decoded = jwt.verify(token, SECRET);
    console.log('Token valido: ', decoded);
// { id: 1, nombre: 'David', rol: 'admin', iat: ..., exp: ... }
// iat = issued at (cuándo se creó)
// exp = expires (cuándo expira)
}catch(error){
    console.log('Token invalido: ', error.message)
}

// ====== TOKEN CON CLAVE INCORRECTA ======
try{
    const decoded = jwt.verify(token, 'Clave_incorrecta');
    console.log('Esto no se ejecuta');
}catch(error){
    console.log('Error: ', error.message)
}

// ====== TOKEN EXPIRADO ======
const tokenCorto = jwt.sign(
    {id:1},
    SECRET,
    { expiresIn:'1s'}
);

setTimeout(()=>{
    try{
        jwt.verify(tokenCorto, SECRET);
    }catch(error){
        console.log('Token expirado: ', error.message);
    }
},2000);