// Esta consiste en asignar a una variable el valor de una funcion:

const saludo = function(){
    console.log('hola');
}

saludo(); // se llama la variable transformada a function.

setTimeout(saludo, 3000) // Esta es una funcion de la biblioteca, que hace que una funcion por el metodo
// callback se ejecute en el tiempo que le digamos que lo haga, esto se especifica en el 
// valor que va despues de la ','. En este caso ejecutara la funcion luego de 3seg.

const numeros = [1,2,3,4,5,6,7];
 
const cuadrado = numeros.map(function(elemento){
    return Math.pow(elemento, 2);
});
const cubo = numeros.map(function(elemento){
    return Math.pow(elemento, 3);
});
const esPar = numeros.filter(function(elemento){
    return elemento % 2 === 0;
});
const esImpar = numeros.filter(function(elemento){
    return elemento % 2 !== 0;
});
const total = numeros.reduce(function(acumulador, elemento){
    return acumulador + elemento;
});

console.log(total);