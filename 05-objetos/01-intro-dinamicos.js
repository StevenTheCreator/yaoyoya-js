// POO, una variable que contiene un objeto con sus propiedades.
const user = {
    email: 'tierro2230@sample.com',
    name: 'Jeison',
    direccion:{ // Se pueden crear objetos dentro de objetos
        calle: '14D',
        numero: 65,
    },
    activo: true,
    hobbies: ['smoking weed', 'sleep', 'study'],//se puede agregar arrays a los objetos.
    recuperarClave: function(){
        console.log('Recuperando clave...')
    }
}
console.log(user.activo);
user.telefono = 3113121234;
//console.log(user.direccion.calle);
for(const propiedades in user.direccion){ // iterando los valores del objeto hijo.
    console.log(user.direccion[propiedades]);
} // Si queremos acceder a un parametro de nuestro objeto
// dentro de otro objeto, simplemente se concatena hasta llegar a el, empezando por objeto
// padre.
console.log(user.hobbies[0]);
console.log(user.hobbies)

//ejemplo con clases de objetos en objetos

class Persona{
    constructor(nombre, edad, ...direccion){
        this.nombre = nombre;
        this.edad = edad;
        this.direccion = new Direccion(...direccion) // se crea un objeto con la clase
        //Direccion y se le indica con el rest parameter que acepte todo lo q le tire de
        // direcciones, en este caso solo 3 parametros: calle, carrera, casa.
    }
}

class Direccion{
    constructor(calle, carrera, casa){
        this.calle = calle;
        this.carrera = carrera;
        this.casa = casa;
    }
}
const persona1 = new Persona('Benzema', '36', '899m', '#32-Camel-Street', 'north Qatar');
console.log(persona1.nombre);
console.log(persona1.direccion.calle);
console.log(persona1.direccion.carrera, persona1.direccion.casa);


// Tambien se puede crear una constante, la cual no permitiria reasignar el nombre de la constante.
// Aun asi como a una variable se le puede agregar, modificar, borrar propiedades de su objeto desde fuera.

const usuario = {id: 1};
//usuario = 2 <-- Esto es lo q no se puede hacer, reasingar un valor a la constante pues pq es una constante.

usuario.nombre = 'Mañe';
usuario.guardar = () => console.log('Guardando', usuario.nombre); // arrow function.
usuario.guardar();
delete user.name;
// Para que nuestra constante no permita que hayan cambios a su objeto aqui el como:
//const user2 = Object.freeze({id:2}); // Esta no permite absolutamente NADA, ni modificar las propiedades existentes.
const user2 = Object.seal({id:2}); // En cambio seal si nos permite algo, y es el modificar las propiedades existentes.
user2.id = 3
user2.name = 'Conor'; // Agregar y lo mismo delete no lo permite seal y obvio freeze.
console.log(user2);// No muestra el name que intentamos agregar.