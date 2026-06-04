// Un array es una variable de tipo estructura, que puede mantener en si mas de 1 valor
let animales = ['perro', 'gato']
console.log(animales); // Imprime el array completo
console.log(animales[0]); // Imprime el primer elemento, que es 0 porque los arrays empiezan en 0
animales[1] = 'mojarra'; // Cambio del valor de indice 1.
animales[2] = 'pez'; // Agrega un nuevo elemento al array
animales.push("Babilla"); // Es un metodo de los array para agregar un valor al final de este, y al imprimirse 
// muestra el lenght tmb.
animales.pop(); // Elimina el valor del final, muestra el lenght.
animales.unshift("Cotorro"); // Metodo para agregar un valor al comienzo, todos dan el lenght.
animales.shift(); // Elimina el valor del comienzo de nuestro array.
console.log(animales);
console.log(animales.length); // Imprime la cantidad de elementos del array
console.log(animales.indexOf('mojarra')); // imprime el indice de mojarra.

animales.sort(); // Clasifica/Organiza el array en orden alfabetico.
//animales.sort().reverse(); // Clasifica el array en orden alfabetico pero al revez, de atras pa alante.

for(animal of animales){
    console.log(animal);
}
