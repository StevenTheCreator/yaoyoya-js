// Synchronim =  Codigo ejecutado linea por linea, espera porque se complete una operacion
// para continuar. Lo q hemos venido haciendo puej.
// EL codigo asyncronimo, sirve para poder ejecutar multiples operaciones de forma simulta-
// nea. No bloquea la forma de ejecucion del codigo y permite al programa continuar.
// Maneja operaciones input/output, callbacks, promises.

setTimeout(() => {
    console.log('Operacion 1')
}, 3000); // operacion asyncronima, se ejecuta, mientras q lo demas se ejecuta.

console.log('Operacion 2');
console.log('Operacion 3');
console.log('Operacion 4');


// Ejecucion de varias operaciones en simultaneo con funciones:

function func1(callback){
    setTimeout(() => {
    console.log('Task 1');
    callback();}, 5000) // Hacemos que se ejecute en orden todo tmb.
}

function func2(){
    console.log('Task 2');
    console.log('Task 3');
    console.log('Task 4');
}

func1(func2);