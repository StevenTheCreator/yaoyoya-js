// El for each puede iterar sobre los elementos de un array y aplicarles una funcion,
// como puede ser una creada por nosotros. forEach(funcion), dentro del parentesis se 
// colocaria dicha funcion que queremos se aplique a cada elemento.

let numeros = [1,2,3,4,5];

numeros.forEach(cubo);
numeros.forEach(mostrarElementos);// Se muestran en consola los numeros del 1 al 5. :D


function mostrarElementos(elemento){
    console.log(elemento);
}

function doblarElementos(elemento, index, array){
    array[index] = elemento * 2;
}

function triplicarElementos(elemento, index, array){
    array[index] = elemento * 3;
}

function cuadrado(elemento, index, array){
    array[index] = Math.pow(elemento, 2);
}

function cubo(elemento, index, array){
    array[index] = Math.pow(elemento, 3);
}

frutas = ['piña', 'manzana', 'sandia', 'mango', 'guanabana'];

frutas.forEach(primeraMayus_Capitalize);
frutas.forEach(mostrarFrutas);

function mostrarFrutas(elemento){
    console.log(elemento);
}

function frutasMayuscula(elemento, index, array){
    array[index] = elemento.toUpperCase();
}

function primeraMayus_Capitalize(elemento, index, array){
    array[index] = elemento.charAt(0).toUpperCase() + elemento.slice(1);
}