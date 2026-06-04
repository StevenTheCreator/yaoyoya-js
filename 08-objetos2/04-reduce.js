// reduce(), es un metodo que nos permite reducir los elementos de un array
// a un valor unico, individual.

const precios = [7, 45, 10, 12, 5, 1, 27];
const total =  precios.reduce(suma);// se llama la funcion que suma todo
// para darnos un total unico.

console.log(`$${total}`);

function suma(acumulador, elemento){ // el acumulador empieza en 0, y se
    // va sumando con el primer elemento, en este caso 7,y ahi va.
    return acumulador + elemento;
}
//

const notas = [80, 10, 50, 75, 90, 100, 26];
const notaMayor = notas.reduce(mayorNota);
const notaMenor = notas.reduce(menorNota);

console.log(notaMenor);

function mayorNota(acumulador, elemento){
    return Math.max(acumulador, elemento);
}

function menorNota(acumulador, elemento){
    return Math.min(acumulador, elemento);
}