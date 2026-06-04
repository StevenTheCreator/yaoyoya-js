// super(), es un keyword que usan las clases hijas para llamar al constru-
// ctor, acceder a las propiedades y metodos de la clase padre (superclass)
// Nos ayuda a no repetir el declarar (si es que se va a usar los mismos
// parametros para las clases hijas) los mismo parametros con su this, 
// pq los heredan de la clase padre; es decir solo se colocar el super() y 
// dentro de los () de este los parametros heredados.

class Animal{
    constructor(nombre, edad){
        this.nombre = nombre;
        this.edad = edad;
    }
    durmiendo(){
        console.log(`${this.nombre} duerme...`)
    }
    movimiento(speed){
        console.log(`${this.nombre} se mueve a una velocidad de ${speed} km/h`);
    }
}

class Gato extends Animal{
    constructor(nombre, edad, color, velocidad){
        super(nombre,edad);
        this.color = color;// solo se declara color que es la propiedad 
        // unica a Gato.
        this.velocidad = velocidad;
    }
    maullando(){
        console.log(`${this.nombre} maulla, miau, miau...`)
        super.movimiento(this.velocidad); // extension del metodo padre a 
        // la hija, pasandole a speed el valor de velocidad al definir el obj
    }   
    
}
class Perro extends Animal{
    constructor(nombre, edad, color, velocidad){
        super(nombre,edad);
        this.color = color;
        this.velocidad = velocidad;
    }
    ladrando(){
        console.log(`${this.nombre} ladra, guau, guau...`)
        super.movimiento(this.velocidad);
    }
}

const gato = new Gato('chepe', 2, 'naranja', 48);
const perro = new Perro('Roco', 3, 'amarillo mate', 30);

console.log('Mi gato se llama',gato.nombre, 'tiene', gato.edad, 'años',
    'y es de color', gato.color);
gato.durmiendo();
gato.maullando();
console.log('Mi perro se llama',perro.nombre, 'tiene', perro.edad, 'años',
    'y es de color', perro.color);
perro.durmiendo();
perro.ladrando();