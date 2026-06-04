// destructuring = Permite extraer valores de arrays y objetos para poder asignarlos a 
// variables de forma conveniente.
// [] = se usa este para deconstruir un array, y estos {} para los objetos, funciones.

// 1- Swap the value of two variables/ Intercambiar el valor de 2 variables.

let a = 2;
let b = 1;

[a, b] = [b, a] // se pasa el valor de [a] a [b] y viceversa(el de [b] a [a])

console.log(a);
console.log(b);

// 2- Intercambiar elementos de un array:

const colores = ['Morado', 'Rosado', 'Rojo', 'Verde', 'Azul'];

[colores[0], colores[4]] = [colores[4], colores[0]];

console.log(colores)// Azul es posicion 0 y morado 4.

// 3- Asignar los valores de un array a variables:

const colors = ['red', 'green', 'white', 'black', 'yellow'];

const [firstColor, secondColor, thirdColor, ...extraColors] = colors//Podemos usar el rest
//  parameter para completar las otra variables

console.log(firstColor);
console.log(extraColors);

// 4- Extraer valores de objetos:

const persona1 = {
    nombre: 'Mandy',
    apellido: 'Wakanda',
    edad: '32',
    job: 'Sales',
}
const persona2 = {
    nombre: 'Kiko',
    apellido: 'Florez',
    edad: '26',
}

const {nombre, apellido, edad, job='desempleado'} = persona2; // como persona2 no tiene job
// podemos asignarlo al extraer/deconstruir el objeto, en este caso persona2.
console.log(nombre);
console.log(apellido);
console.log(edad);
console.log(job);

// 5-Desestructurar parametros de una funcion:

function displayPerson({firstName, lastName, age, job='Desempleado'}){
    console.log(`${firstName} ${lastName}`);
    console.log(`${age}`);
    console.log(job);
}

const person1 = {
    firstName: 'Mandy',
    lastName: 'Wakanda',
    age: '32',
    job: 'Sales',
}
const person2 = {
    firstName: 'Kiko',
    lastName: 'Florez',
    age: '26',
}

displayPerson(person2); // person2 no tiene job entonces podemos asignarselo alla en la
// funcion.



