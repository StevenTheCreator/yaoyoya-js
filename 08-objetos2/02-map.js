// el map() puede iterar sobre los elementos de un array y aplicarles una funcion,
// como puede ser una creada por nosotros como el forEach(), pero este retorna los elementos
// en un array

const numeros = [1,2,3,4,5];

const cuadrados = numeros.map(cuadrado);
const cubos = numeros.map(cubo)

//console.log(cubos);

export function cuadrado(elemento){
    return Math.pow(elemento, 2)
}

export function cubo(elemento){
    return Math.pow(elemento, 3)
}

const estudiantes = ['Bob Esponja', 'Patricio', 'Calamardo', 'Don Cangrejo'];

const mayuEstu = estudiantes.map(mayuscula);
const minuEstu = estudiantes.map(minuscula);
//console.log(minuEstu);

function mayuscula(elemento){
    return elemento.toUpperCase();
}

function minuscula(elemento){
    return elemento.toLowerCase();
}

const fechas = ['20-03-2025', '16-05-2004', '12-11-2008'];
const fechaNewOrder = fechas.map(reformaFecha);
//console.log(fechaNewOrder);

function reformaFecha(elemento){
    const partes = elemento.split('-'); // itera individual cada elemento y lo divide por
    // los guiones -.
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}