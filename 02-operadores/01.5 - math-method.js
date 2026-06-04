// Math = Es una libreria que contiene toda una coleccion de propiedades y metodos.

let x = 10;
let y = 34;
let z = 12;
// Todos los math llevan un parentesis donde se coloca la variable la cual se quiere ejercer el math.
//Math.round() =  redondea el numero al numero entero mas cercano, si es por ej= 3,78 = 4, si es 3,28, redondeara
// 3.
//Math.floor() = redondea siempre para abajo. Ej= 3,78 = 3
//Math.ceil() = redondea siempre para arriba. Ej= 3.48 = 4
//Math.trunc() = Elimina cualquier decimal en el numero =  3,45 = 3
//Math.pow(x, y) = Permite hacer potencia a un numero. Ej = Math.pow(3, 2) = 9
//Math.sqrt() = Permite saber la raiz cuadrada de un numero. Ej= Math.sqrt(64) = 8
//Math.log() = Para saber el logaritmo de un numero.
//Math.sin() =  Para saber el seno de un numero, numeros radianes.
//Math.cos() = Para saber el coseno de un numero.
//Math.abs() =  Para saber el valor absoluto de un numero, es decir lo q se coleque en los () sera 100pre positivo.
let max = Math.max(x, y, z); // Permite saber el numero de mayor entre las variables.
let min =  Math.min(x, y, z); // Permite saber el numero menor entre las variables.
console.log(max, min);