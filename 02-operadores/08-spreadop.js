// El spread operator(...) permite expandir en diferentes elementos a los iterables,
//  como los array o los string.

// Ej: Queremos saber el valor mayor y menor de un array usando la libreria de math.

let numeros = [1, 2, 3, 4, 5];
//let mayor = Math.max(numeros); // Si se coloca asi no dara nada pq el metodo max solo 
// funcionaria asi para saber el mayor de varias variables, aqui es donde entra en juego
//  el spread operator(...)
let mayor = Math.max(...numeros);
console.log(mayor);
let menor = Math.min(...numeros);
console.log(menor);

//String

let nombre = 'Mayimbu';
// let letras = [...nombre]; // Muestra nuestro string en un array.
// Tambien se puede hacer mas malabares como con el metodo .join
let letras = [...nombre].join('-'); // Transforma el array a un string. A string used to separate one element of 
// the array from the next; join hace que podamos agregar un string para separar nuestro array de string, en este 
// caso saldria m-a-y-i-m-b-u.
console.log(letras);

// other sample:

let verduras = ['marañon', 'aguacate', 'berenjena'];
let frutas = ['mango', 'fresa', 'mamon'];
let comida_natural = [...verduras, ...frutas, 'naranja'];// podemos combinar 2 array y hasta agregarle mas cosas.
console.log(comida_natural);
