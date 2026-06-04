// Los setter y getter son metodos especiales usualmente usados en la clases
// getter = Metodo que hace que una propiedad sea leible.
// setter = Metodo que hace que una propiedad sea escribible.

class Rectangulo{
    constructor(ancho, altura){ 
        this.ancho = ancho;
        this.altura = altura;
    } // Asi podemos al crear nuestros objetos llamarlos y agregar el valor que querramos
    // desde int, strings, o simbolos, pero no es lo adecuado. Lo adecuado seria que solo
    // permita valores numericos, entonces aqui entran nuestros metodos vales.
    set ancho(newAncho){
        if(newAncho > 0){
            this._ancho = newAncho; // aqui se hace que la propiedad sea privada y solo se
            // pueda modificar con el mismo set.
        }else{
            console.log('Solo es aceptable valores positivos.')
        }
    }
    set altura(newAltura){
        if(newAltura > 0){
            this._altura = newAltura;
        }else{
            console.log('Solo es aceptable valores positivos.')
        }    
    }    
    get ancho(){ // nos permiten obtener nuestro ancho y altura privados.
        //pq sino saldrian undefined al imprimirlos.
        return `${this._ancho.toFixed(1)}cm`;// le añadimos q muestre 1 decimal con el to fixed
    }
    get altura(){
        return `${this._altura.toFixed(1)}cm`;
    }
    // con los getter podemos incluso añadir logica adicional sin que este
    // definido como parametro en el constructor(){}:
    get area(){
        return `${(this._altura * this._ancho).toFixed(1)}cm^2`;// siempre privados
    }

}

const rectangulo = new Rectangulo(30, 12);

console.log(rectangulo.altura, rectangulo.ancho); // salen undefined pq
// toca con los getter.
rectangulo.altura = 17; // seteando(modificando) nuevos valores
rectangulo.ancho = 3
console.log(rectangulo.altura, rectangulo.ancho, rectangulo.area)

