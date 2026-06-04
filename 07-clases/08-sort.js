// Es un metodo usado para organizar de forma lexicografica los elementos de un array.
// Lexicografica es q prioriza la letra de quien esta primero en el alfabeto, en los numeros
// prioriza el orden de 1 a 9.

const palabras = ['hola', 'adios', 'me voy', 'te extraño', 'te quiero'];

palabras.sort();

console.log(palabras); // las ordena segun su primer caracter y el orden en el alfabeto.

const numeros = [3, 10, 2, 1, 5, 7, 8, 4, 20];

numeros.sort(); // [1, 10, 2, 20, 3, 4, 5, 7, 8] // el 10 va despues del 1 pq lleva un 1 
// tmb. Lo mismo el 20 con el 2.
console.log(numeros);

const numbers = [3, 10, 2, 1, 5, 7, 8, 4, 20];

numbers.sort((a, b) => a - b); // ordena los numeros de menor a mayor, y si se quiere lo
// contrario solo se invierte la resta b - a;

console.log(numbers);

// tambien con array de objetos:

const personas = [{nombre: 'Casiani', edad: 26}, {nombre: 'Juliano', edad: 30},
                   {nombre: 'Rodo', edad: 16}];

personas.sort((a, b) => a.edad - b.edad);// ordenera por edad de menor a mayor. para lo 
// contrario, solo invertir.
// para ordenarlos lexicograficamente por los nombres la funcion seria otra:
// ((a, b) => a.nombre.localCompare(b.nombre)); 
console.log(personas);