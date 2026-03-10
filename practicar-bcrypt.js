import bcrypt from "bcryptjs";

async function practicar(){
    const password='Miclave123';
    // ====== HASHEAR ======
    // salt = datos aleatorios que se agregan al hash
    // 12 = "rondas" de encriptación (más rondas = más seguro pero más lento)
    const salt = await bcrypt.genSalt(12);
    console.log('Salt: ', salt);
    const hash = await bcrypt.hash(password,salt);
    console.log('Hash: ',hash);

    // Forma corta (genera salt automáticamente):
    const hash2 = await bcrypt.hash(password,12);
    console.log('Hash 2: ', hash2)    
  // ¡Cada vez genera un hash DIFERENTE!
  // Pero ambos representan la misma contraseña
  // ====== COMPARAR ======
  // ¿Cómo verificar si una contraseña es correcta?
  // NO puedes "des-hashear". Solo puedes COMPARAR. 
    const esCorrecta = await bcrypt.compare('Miclave123', hash);
    console.log('Correcta? ', esCorrecta)
    const esIncorrecta = await bcrypt.compare('ClaveEquivocada', hash);
    console.log('Correcta?', esIncorrecta)
}

practicar()