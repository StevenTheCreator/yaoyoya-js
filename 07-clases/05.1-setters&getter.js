
class Persona{
    constructor(firstname, lastname, edad){
        this.firstname = firstname;
        this.lastname = lastname;
        this.edad = edad;
    }
    // seteamos para first y last- name reciban solo strings y edad numeros.
    set firstname(newFirstName){ // seteando las normas para nuestro FN.
        if(typeof newFirstName === "string" && newFirstName.length > 0){
            this._firstname = newFirstName;
        }else{
            console.log('Ingresa un valor que sea solo string')
        }
    } 
    set lastname(newLastName){// seteando las normas para nuestro LN.
        if(typeof newLastName === "string" && newLastName.length > 0){
            this._lastname = newLastName;
        }else{
            console.log('Ingresa un valor que sea solo string')
        }
    } 
    set edad(newEdad){
        if(typeof newEdad === "number" && newEdad >= 0){
            this._edad =newEdad;
        }else{
            console.log('Esa no es una edad valida cv')
        }
    }
    get firstname(){
        return this._firstname;
    }
     get lastname(){
        return this._lastname;
    }
     get edad(){
        return `${this._edad} años`;
    }
    get fullname(){ // logica adicional para fullname sin estar en los
        //parametros.
        return `${this._firstname} ${this._lastname}` ;
    }
}

const persona = new Persona('Julio', 'Galarza', 0);

console.log(persona.firstname);
console.log(persona.lastname); 
console.log(persona.fullname);// tmb se puede solo juntando fn y ln en el console
console.log(persona.edad)
