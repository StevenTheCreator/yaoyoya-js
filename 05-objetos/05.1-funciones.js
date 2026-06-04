// Es una seccion de codigo reutilizable. basicamente: Declare code once, use it whenever you want.
// Llama a la funcion y podras utilizarla.

function felizCumpleaños(usuario, edad){ //Parametros
    console.log('Feliz cumpleaños a ti');
    console.log(`Feliz cumpleaños querido ${usuario}`);            
    console.log(`Tienes ${edad} años ${usuario}`);
}

felizCumpleaños();
felizCumpleaños('Patricio')
felizCumpleaños('Patricio', 5) // argumentos

function suma(a, b){
    // resultado = a + b;
    // return resultado; // Podemos hacerlo asi, almacenando el resultado en una variable, o tmb asi directo:
    return a + b;
}

// let total = suma(4, 5);
// console.log(total); // Podemos llamar a la funcion almacenandole en una variable y imprimirla posteriormente(la
// variable). Tambien se puede directamente imprimir en consola la funcion:
console.log(suma(4, 7));

function esPar(numero){ // Funcion pa saber si es par o no.
    // if(numero % 2 === 0){
    //     return true;
    // }else{
    //     return false; // Se puede hacer tambien con el operador ternario(ternary operator).
    // }
    let siOno = numero % 2 === 0 ? true : false; // se crea una variable interna y se hace la magia.
    return siOno;
}

console.log(esPar(2));

function isValidEmail(email){
    return email.includes('@') ? true : false; // se puede el ternary en una sola linea con un return tmb, magia.
}

let esValidoEsteEmail = isValidEmail('mojarra43@oceano.com');// Forma de almacenado en variable :p
console.log(esValidoEsteEmail);
