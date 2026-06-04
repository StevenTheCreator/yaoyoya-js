// Ahora veremos un constructor llamado Function(), que es el constructor de las funcionaes.

function Punto(x, y){
    this.x = x;
    this.y = y;
    this.dibujar = function() {console.log("Dibujando....")}
}
// Uso del metodo .call
// En estructura recibe 1ero un objeto y luego los argumentos de la funcion .call({}, x, y)
let punto = { z:7 } // Creando un nuevo punto z
//Punto.call(punto, 1, 2)// punto es ahora un punto z, con los argumentos x, y, forma los 3 puntos, .call, lo q hace
// es agregarle a la variable punto los argumentos y metodos de la funcion Punto, entonces por eso es q imprime los 3.
// Tambien esta .apply, q hace lo mismo q el call pero los argumentos se deben pasar en un array.
Punto.apply(punto, [1,2])
console.log(punto)
//Uso del constructor function
// const Point = Function('x', 'y', `this.x = x;
//     this.y = y;
//     this.dibujar = function() {console.log("Dibujando....")}`);
// // Igual nunca usar esta garcha, solo es pa saber usarlo
// const p = new Point(1,2);
// console.log(p);