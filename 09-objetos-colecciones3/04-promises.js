// Promises = Es un objeto que maneja operaciones asyncronicas.
// Debes envolver el promise object en tu codigo asyncronico.
// "I promise to return a value"
// PENDING -> RESOLVED or REJECTED: queda en pending y luego retorna el 
// valor resuelto o rechazado.
// new Promise((resolve, reject) => {asynchrous code})

// DO THESE CHORES/QUEACERES DEL HOGAR IN ORDER

// 1. WALK THE DOG
// 2. CLEAN THE KITCHEN
// 3. TAKE OUT THE TRASH

// ejemplo con callbacks antes de demostrar lo bueno que son los promises:

// function walkDog(callback){
//     setTimeout(()=>{
//         console.log("You walk the dog🐕");
//         callback();
//     }, 1500)
// }

// function cleanKitchen(callback){
//     setTimeout(()=>{
//         console.log("You clean the kitchen🧽");
//         callback();
//     }, 2500)
// }

// function takeOutTrash(callback){
//     setTimeout(()=>{
//         console.log("You take out the trash🗑♻");
//         callback();
//     }, 500)
    
// }

// walkDog(()=>{
//     cleanKitchen(()=>{
//         takeOutTrash(() =>{
//             console.log("You finish all the chores!")
//         })
//     })
// })// Se ejecutan en orden, pero si fuesen mas de 3 funciones, desde 5 pa
// arriba ya empiezan los callback-hell q seria bastante tedioso de leer.
// Aqui entran nuestro promises:

function walkDog(){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
        const dogWalked = true;
        if (dogWalked) {
            resolve("You walk the dog🐕");// //si se resuelve q diga esto:
        }else{
            reject("You DIDn`t walk the dog🐕")
        }
        
        
    }, 1500)
    })
}

function cleanKitchen(){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
        const kitchenCleaned = true;
        if (kitchenCleaned) {
            resolve("You clean the kitchen🧽");// //si se resuelve q diga esto:
        }else{
            reject("You DIDn`t clean the kitchen!")
        }
        
    }, 2500)
    })
}

function takeOutTrash(){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
        const trashTakenOut = false;
        if (trashTakenOut) {
            resolve("You take out the trash🗑♻");// //si se resuelve q diga esto:
        }else{
            reject("You DIDn`t take out the trash!")
        }
        
    }, 500)
    })
    
}
// Empleacion, funciona como funcion().then()(then significa: Luego de
// llamar la funcion, el valor q tenga, imprimelo):
walkDog().then(value => {
    console.log(value); return cleanKitchen()
}).then(value =>{
    console.log(value); return takeOutTrash()
}).then(value =>{
    console.log(value);
    console.log("You finishèd all the chores!")
}).catch(error => console.log(error));// Hacemos que no de objeto Uncaught
// error con catch(atrapamos el error permitiendo la continuidad del code).
