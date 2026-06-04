// Alcances/Scopes en las variables.
// Las variables si se declaran por ejemplo 2 con el mismo nombre, digamos
// let x = 2; y
// let x = 3; // Esto dara error porque estando 2 variables en el mismo entorno/scope(alcance) no se puede, tiene q
// tener otro nombre; pero si se usan 2 variables con el mismo nombre, una estando en el archivo de forma global y
// la otra en una funcion digamos, entonces si se podra, pq una esta afuera( y pertence a afuera) y la otra pertenece
// a la funcion. O tambien se puede encaso de que el nombre de la variable se repita pero en 2 funciones distintas:

let x = 2;
console.log(x);// Si se comenta los console.log de las funciones y sus variables las dejamos solo definidas sin
// asignarsele un valor, el valor que estas tendran seria de 2, ya q la variable x que esta fuera de ellas seria una
// variable global la cual ellas estan utilizando.
function funcion1(){
    let x = 3
    console.log(x);
}
function funcion2() {
    let x = 2
    console.log(x);
}

console.log(funcion1(), funcion2());
// No da error nada, nadita.