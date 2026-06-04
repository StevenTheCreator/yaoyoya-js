// AND(&&), OR(||), NOT(!).

let mayor = true;
let miembro = false;

console.log(mayor && miembro); // AND para arrojar true requiere que ambos datos sean true, de lo contrario
//  dara false.
console.log(mayor || miembro); // OR en cambio con que solo haya un true entre los datos, es suficiente para
//  que arroje true la consola. Es decir para que de false todos los datos deben ser false.
console.log(!mayor); // NOT se coloca antes de la variable/dato, y basicamente invierte su valor, si es true 
// mostrara falso, y si es falso pues true.

isSunny = true;

if(!isSunny){
    console.log('Va a caer cule aguacero');
}else{
    console.log('Efectivamente, cule sol');
}