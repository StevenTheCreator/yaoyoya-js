// Las funciones tmn son objetos, sino que estos son de 1ra Clase, 1A

function Usuario(nombre){
    this.nombre = nombre;
}
console.log(Usuario.length); // Se les puede aplicar propiedades tal como un objeto: Usuario.name.

const U = Usuario; // Asignar a una variable
let user = new U('Mañe');
console.log(user);

function of(Fn, arg){ // Pasar una funcion a otra funcion como argumento
    return new Fn(arg);
}
let user1 = of(Usuario, "Oñate"); // Se le pasa la funcion Usuario
console.log(user1);

// Tambien se le puede retornar lo de una funcion a otra nueva:

function returned(){
    return function(){
        console.log("Hello");
    }
}
let saludo = returned();
saludo();