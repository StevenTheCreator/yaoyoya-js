// Las funciones constructoras es la adecuado crearlas con UPper CamelCase a diferecia
// de las factory.
// Las propiedades de este tipo de funciones se asignan con this, que seria como: 
// Propiedad de ESTA funcion.
// Cuando a una funcion en una propiedad se agrega una funcion del tipo que sea, 
// no se les llama funcion sino metodos.
function Usuario(){
    this.id = 1;
    this.recuperarClave = () => console.log("Recuperando clave...")//metodo
}

let usuario = new Usuario();// new retorna las propiedades de Usuario() a la variable nueva
//  creada.
// Para crear sus objetos solo es q creemos la variable y se le asigne ademas de la funcion
// antes de esta claro, la palabra new, que significaria nuevo Usuario(), es decir nuevo 
// objeto.
console.log(usuario);

// Objeto, para centrar el aprendizaje del this

const persona1 = {
    id: 1,
    nombre: 'Ismael',
    diHola: function(){
        console.log(`Hola, me llamo ${this.nombre}`)
    } ,
}
persona1.diHola();

// Constructor otro ejemplo:

function Carro(marca, modelo, año, color){
    this.marca = marca;
    this.modelo = modelo;
    this.año = año;
    this.color = color;
    this.manejar = function(){
        console.log(`Tu manejas el ${modelo}`)
    }
}

const carro1 = new Carro('mazda', 'Hybrid', '2023', 'black');
console.log(carro1.color);

carro1.manejar();