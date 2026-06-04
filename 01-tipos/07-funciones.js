function saludo(){
    console.log("Hola, caremonda!")
}
saludo(); // llamada a la función saludo().

function suma(a, b){ // Funcion que recibe 2 parametros a y b. Cuando se llama a la funcion,
//  estos parametros se les llama argumentos.
    console.log(arguments); // arguments es un objeto que contiene todos los argumentos pasados a la funcion.
    return a + b; // devuelve la suma de a y b. El return sirve para enviar un valor de vuelta a quien llamó a la 
    // funcion
}
let resultado = suma(5, 10, 20, 30, 15); // llamada a la función suma() con argumentos 5 y 10
console.log(resultado);
console.log(typeof suma)