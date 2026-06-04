let numero = 5;
let texto = 'Hola mojarra';
let verdadero = true;
let falso = false;
let nulo = null;
let noDefinido;
let undef = undefined;

//String methods

// Siempre que uno quiera acceder a las propiedades o metodos de algo(una variable, objeto) toca colocar ese algo con
// un punto. ej:
console.log(texto.charAt(0));// metodo chatAt, segun la posicion colocada en los parentisis, imprimira el caracter
// que haya en esa posicion.
console.log(texto.indexOf('o'));// metodo indexOf, indica la posicion/indicador, de la letra o, aunque hayan mas de
// una o, mostrara la posicion de la 1era o no importa q.
console.log(texto.lastIndexOf('o'));// lastIndexOf en cambio muestra la posicion de la ultima o.
console.log(texto.length); // Es una propiedad para cualquier string.
console.log(texto.trim())// Esta propiedad quita los espacios after de tu string, en mi caso el string no tiene nada igual.
console.log(texto.toUpperCase());
console.log(texto.toLowerCase());
console.log(texto.startsWith('H'));// Es como para testear si un string empieza por lo q se asigne en los (), si si
// entonces dara true, sino entonces false.
// Mas metodos:
let numero_de_telefono = '314-344-5655';
console.log(numero_de_telefono.replaceAll('-', ''))// el replaceAll hace que podamos reemplazar un caracter o valor
// de la cadena/string por otro valor o caracter. En este caso remplaza los guiones por nada, osea eliminaria los guines,
// dejando todo pegao.
console.log(numero_de_telefono.padStart(20, "-")) // el padStart permite que podamos ampliar la longitud de un string
// podemos asignar la longitud como querramos, y luego de la coma se indica que caracter o valor, queremos que se use
// al comienzo(de ahi viene el start), en este caso hace q el string sea de 20 de longitud completandolo con -.
console.log(numero_de_telefono.padEnd(20, '*'));// padEnd es la misma definicion que la anterior pero el final del
// string.

// String Slicing =  Es como recortar un pedazo de un string en un substring. Su formula es esta:
// string.slice(start, end) start representa el indice de donde queremos que comience la extraccion del string 
// o recorte, y end el indice de donde queremos que termine.
const Fullname = 'Rapatu madre';
let firstname = Fullname.slice(0, 5);// Se puede combinar con metodos como indexOf y lastindexOf
let lastname = Fullname.slice(7,12);

console.log(firstname, lastname);

// Method chaining, consiste en el como se concatenan por medio del . , varios metodos que queremos que se apliquen
// a nuestra variable.

let usuario = window.prompt('Say something: '); //  ventana donde lo q escribamos se guarda en usuario.
usuario = usuario.trim().charAt(0).toUpperCase() + usuario.trim().slice(1).toLowerCase().
console.log(usuario);