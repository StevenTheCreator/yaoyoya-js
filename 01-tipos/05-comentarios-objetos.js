// se hacen con 2 slashs al comienzo
let nombre = "Julio Jaramillo";
// los objetos son referencias a un espacio en memoria 
let hombreGalleta = { nombre: 'Jengibre', sabor: 'dulce', valor: 100,}
console.log(hombreGalleta); // Este es un objeto con todo y sus propiedades.
// Se puede imprimir una propiedad en especifico:
console.log(hombreGalleta.sabor);
// Se pueden agregar propiedades a un objeto:
hombreGalleta.color = 'marron';
console.log(hombreGalleta);
// Se pueden eliminar propiedades de un objeto:
delete hombreGalleta.valor;
console.log(hombreGalleta);
// Se pueden crear objetos dentro de objetos:
let galleta = {
    nombre: 'Galleta de chocolate',
    sabor: 'chocolate',
    valor: 200,
    ingredientes: {
        harina: '100g',
        azucar: '50g',
        chocolate: '30g'
    }
};
console.log(galleta);
// Se pueden acceder a los objetos dentro de objetos:
console.log(galleta.ingredientes.harina);