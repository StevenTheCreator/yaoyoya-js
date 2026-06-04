// Las arrow function son una forma aun mas corta y chevere de hacer la funcion declarada:

const saludo = (nombre) => console.log(`Hola ${nombre}`); // como se ve, solo con colocar 
// unos () y luego la flecha ya hacemos que saludo sea funcion. Le agregue de una un
// parametro a los (), nombre.

saludo('Mike'); // se llama la constante transformada a funcion, ademas que podemos agregar los
// parametros y argumentos que deseemos.

setTimeout(() => console.log("chao"), 3000);// se ejecuta la funcion arrow en 3 seg.

const numeros = [1,2,3,4,5,6,7];

const cuadrado = numeros.map((elemento) => Math.pow(elemento, 2));
const cubo = numeros.map((elemento) => Math.pow(elemento, 3));
const esPar = numeros.filter((elemento) => elemento % 2 === 0 ); // se puede colocar el
// el return pero no es necesario cuando es una sola linea el cod.

console.log(esPar);