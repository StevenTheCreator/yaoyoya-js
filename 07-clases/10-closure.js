// Closure = Son funciones definidas dentro de otras funciones, lo funcion que hereda tiene
// acceso a las variables y el scope(alcance) que tiene la funcion outer(de la cual hereda).
// Permite el uso de variables privadas y mantenimiento estatal.
// Usado mucho con los frameworks de JS, tales como: Vue, React, Angular.

function outer(){

    let message = 'hola';
    function inner(){ // la funcion interna puede trabajar en el scope de la externa, eso
        // implica sus variables y demas.
        console.log(message);
    }
    inner(); // Se declara la funcion interna dentro de la externa, para que cuando se
    // llame la externa la ejecute, sino se hace esto no pasaria nada pq habria entonces q
    // llamar desde fuera a la interna(inner()) directamente, pero no es necesario haciendo
    // esto que hacemos.
}

message = 'chao' //Las variables son privadas, por lo que no es allowed su modificacion
// desde un scope externo(desde fuera).

outer(); // se llama la funcion externa, para su ejecucion 

// Ejemplo, incrementar:

function crearContador(){
    let contador = 0; // tiene q ser let, pq si es const no puede cambiar :D.

    function incrementar(){
        contador++;
        console.log(`La cuenta aumento a ${contador}`);
    }

    function getContador(){
        return contador;
    }

    return {incrementar, getContador}; // retorna incrementar(), cuando crearContador(), 
    // sea llamado. Agregamos tmb la funcion creada para obtener el contador individualmente.
}

const cuenta = crearContador();

cuenta.incrementar();
cuenta.incrementar();

cuenta.contador = 0; // modificando el contador privado.

//console.log(contador); dara error pq estamos tratando de modificar un valor privado
// para obtener de forma individual nuestro contador, tendriamos q crear otra funcion para
// ello, lo cual haremos...
console.log(`La cuenta actual es de ${cuenta.getContador()}`); // Funciona.

// modificador de puntaje:

function createGame(){
    let score = 0; // Aqui creamos un modificador de puntaje, pero la variable score al ser
// global, es modificable por cualquier persona que tenga acceso al codigo, entonces, colo-
// caremos nuestro modifacador de puntaje dentro de un closure function.

    function aumentarScore(puntos){
        score += puntos;
        console.log(`+${score}`);
    }

    function decrementarScore(puntos){
        score -= puntos;
        console.log(`+${score}`);
    }

    function getScore(){
        return score;
    }
    return{aumentarScore, decrementarScore, getScore};

}

//Usando asi los objetos no dara nada pq estan ahora dentro del closure:
// aumentarScore(5);
// aumentarScore(5);
// decrementarScore(4); // Toca crear el objeto, para ahi si poderlos usar:
const game = createGame()
game.aumentarScore(5);
game.aumentarScore(5);
game.decrementarScore(4);

console.log(`El resultado final es de ${game.getScore()} puntos`);