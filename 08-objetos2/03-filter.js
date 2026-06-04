// El filter toma un array y como con los callback, se le aplica a este array una funcion 
// en los parentesis. Los elementos que devuelva seran determinados por la condicion
//  que se aplique, a diferencia del map q devuelve todos los elementos con la funcion q
// se aplique, filter es mas para filtrar los valores que queremos sacar del array.

let numeros = [1,2,3,4,5,6,7];

const par = numeros.filter(sonPares);
const impar = numeros.filter(sonImpares);
//console.log(impar);

export let PI = 3.1416;

export function sonPares(elementos){
    return elementos % 2 === 0;
}

export function sonImpares(elementos){
    return elementos % 2 !== 0;
}
//// 

const edades = [10, 18, 20, 14, 15, 12, 80];

const esAdulto = edades.filter(isAdult);
const esMenorDeEdad = edades.filter(isChild);
//console.log(esMenorDeEdad);

function isAdult(elemento){
    return elemento >= 18;
}

function isChild(elemento){
    return elemento < 18;
}

///

const palabras = ['tanque', 'mazorca', 'coco', 'cereza', 'marañon'];

const shortWord = palabras.filter(palabrasCortas);
const longWord = palabras.filter(palabrasLargas);
//console.log(longWord);

function palabrasCortas(elemento){
    return elemento.length <= 6;
}

function palabrasLargas(elemento){
    return elemento.length > 6;
}