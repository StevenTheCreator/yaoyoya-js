// inheritance = Permite a una clase nueva heredar las propiedades y metodos
// de una clase existente. (Parent --> Child) Clase padre a hija.
// Ayuda a no repetir tanto codigo.(Code reusability) porque no hay q repe-
// tir los mismos metodos en cada clase. Ademas cada clase hija puede tener
// dentro de si un metodo propio.

class Animal{
    vivo = true;

    comiendo(){
        console.log(`El ${this.name} esta comiendo.`);
    }
    durmiendo(){
        console.log(`El ${this.name} esta durmiendo`);
    }
}
class Tiburon extends Animal{
    name = 'tiburon';
    detectandoSangre(){
        console.log(`el ${this.name} huele sangre cerca...`)
    }
}
class Mojarra extends Animal{
    name = 'mojarra';
    cagando(){
        console.log(`La ${this.name} caga....`)
    }
}

const tiburon = new Tiburon();
const mojarra = new Mojarra();

console.log(tiburon.vivo)
tiburon.comiendo();
tiburon.durmiendo();
mojarra.comiendo();
mojarra.durmiendo();
tiburon.detectandoSangre();
mojarra.cagando();

