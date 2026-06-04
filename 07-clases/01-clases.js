// Las clases proveen una mejor estructura para trabajar con objetos, desde
// funciones y propiedades sus objetos. Con estas se vera lo que es la
// herencia, encapsulacion, static keyword.

class Producto{
    constructor(nombre, precio){
        this.nombre = nombre;
        this.precio = precio;
    }
    mostrarProducto(){
        console.log(`Producto: ${this.nombre}`);
        console.log(`Precio: $${this.precio}`);
    }
    calcularTotal(impuesto){
        return this.precio + (this.precio * impuesto);
    }
}
const impuesto = 0.05;
const producto1 = new Producto('Computador', 300);
const producto2 = new Producto('Cuaderno', 4);

producto1.mostrarProducto();
const total = producto1.calcularTotal(impuesto);
console.log(`El precio total (con los impuestos del gobierno) es: $${total}`);