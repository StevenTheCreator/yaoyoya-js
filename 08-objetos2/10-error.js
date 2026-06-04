// Errores = Son objetos que representan en consola un error que esta ocurriendo en nuestro
// codigo. Ocurre mucho con las operaciones input o cuando se establece una conexion.
// Para eso se usa lo siguiente:
// try {} = Encapsula codigo que posiblemente lo mas seguro, cause error.
// catch {} = Atrapa y maneja cualquier error recibido del try{}. Recibe los errores.
// finally {} = (opcional) Siempre ejecuta. Usado mas que todo para limpiar.
// Para cerrar archivos, cerrar conexiones, mostrar recursos.

try{
    console.log(x); // variable no difinida
}
catch(error){
    console.log(error)
}// Haciendo esto en consola no nos sale la cule X en rojo y lo de uncaught
// error 
finally{ // Hace la limpieza alla error o no. Osea siempre se ejecuta.
    console.log('siempre me ejecutare.')
}
console.log('Has llegado a esta linea de codigo, genial')// No se interrumpe la ejecucion.

try{
    const dividendo = Number(window.prompt("Ingresa un dividendo: "));
    const divisor = Number(window.prompt("Ingresa un divisor: "));
    
    if (divisor === 0) { // Podemos agregar mensajes personalizados a nuestros errores
        throw new Error("No puedes dividir por 0"); // creamos un Objeto error nuevo
    }
    if (isNaN(dividendo) || isNaN(divisor)) {
        throw new Error("Solo valores numericos.")
    }
    const resultado = dividendo / divisor;
    console.log(resultado);
}
catch(error){
    console.log(error);
}

console.log('Has llegado al fin 2');