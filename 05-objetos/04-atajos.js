let objeto = {};
// objeto.constructor nos muestra la propiedad como se crea un objeto la cual es Object()
let objeto2 = new Object(); // con esta propiedad se puede crear objetos como sea.

// lo mismo existen las propiedades para:
new String(); // "" '', estos es mejor crearlos literales, igual se le puede sacar su valor con el metodo
// .valueOf(). Lo mismo lo tienen los 3 sig
new Array(); //[]
new Number(); // 12
new Boolean();// true false
// EL type of dato de estos constructors son de tipo Object.

function Usuario(){
    this.name = "Cagon2023"
}
let usuario = new Usuario();
console.log(usuario.constructor);