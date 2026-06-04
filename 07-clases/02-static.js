// static es un keyword que puede definir tanto parametros como 
// metodos(funciones). Estos van dentro de las clases y van por lo general
// fuera del constructor{}. Pueden ser llamado desde fuera solo con el
// nombre de la clase concatenado(.) con el nombre de la variable static, lo
// mismo con los metodos de la clase:

class MathUtil{
    static PI = 3.14159;

    static obtenerDiametro(radio){
        return radio * 2;
    }
    static obtenerCircunferencia(radio){
        return this.PI * radio;
    }
    static obtenerArea(radio){
        return this.PI * radio * radio;
    }
}

console.log(MathUtil.PI);
console.log(MathUtil.obtenerDiametro(10));
console.log(MathUtil.obtenerCircunferencia(10));

// static con constructor:

class Usuario{ 
    static contadorDeUsuarios = 0;
    constructor(nombre){
        this.nombre = nombre
        Usuario.contadorDeUsuarios++;
    }
    saludaHola(){
        console.log(`Hola me llamo ${this.nombre}`);
    }
    static getContadorDeUsuarios(){ // metodo estatico
        console.log(`Hay en el momento ${Usuario.contadorDeUsuarios}`);
    }
}

const usuario1 = new Usuario('Charlie');
const usuario2 = new Usuario('Mañe');

console.log(usuario1.nombre);
usuario1.saludaHola()
console.log(usuario2.nombre);
usuario2.saludaHola();
//console.log(Usuario.contadorDeUsuarios) con el metodo static creado no hay
//necesidad del imprimirla directamente sino se llama el metodo concatenado
// a la clase.
Usuario.getContadorDeUsuarios()