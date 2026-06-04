// cuando se crea un objeto por medio de una variable, lo q se crea es una
//  direccion de donde se encuentra este mas
// no se guarda ahi donde se crea el objeto.
let a = {};
let b = a;

b.prop = 1; // se le agrega a los 2, osea tienen la misma direccion
console.log(a, b);

// con las funciones, en cambio, con los parametros no se puede asignar la
// referencia de la variable y q la , sino que simplemente la toma pero no
//  le aplica nada de las propiedades.

// function suma(n){
//     n++;
// }   
function suma(n){ //Aca se quiere aplicar esto pero con los objetos, con
//  una propiedad, pero si va a funcionar pq 
    //los objetos si 
    n.prop++
}
// BASICAMENTE LOS PRIMITIVOS SE COPIAN Y LOS DE REFERENCIA SE 
// Referencian: objetos, array, funciones.

suma(a);
console.log(a);