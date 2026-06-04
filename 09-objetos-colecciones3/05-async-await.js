//Async/await = Two Keywords.
//  Async = Hace que una funcion retorne una promesa.
//  Await = Hace que una funcion async espere por una promesa.
// Te permite escribir codigo asyncronimo de manera sincronica
// Async no tiene parametros de resolve ni reject.
// Everything after Await is placed in an event queue.

// async function walkDog(){
function walkDog(){
    //las async no usan ni resolve ni reject/ empty Promise.//
    // aun asi da error pq necesita resolver o rechazar por el if else.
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
        const trashTakenOut = true;
        if (trashTakenOut) {
            resolve("You take out the trash🗑♻");// //si se resuelve q diga esto:
        }else{
            reject("You DIDn`t take out the trash!")
        }
        
    }, 500)
    })
    
}

// No necesitamos el method chaining con el async-await.

// walkDog().then(value => {
//     console.log(value); return cleanKitchen()
// }).then(value =>{
//     console.log(value); return takeOutTrash()
// }).then(value =>{
//     console.log(value);
//     console.log("You finishèd all the chores!")
// }).catch(error => console.log(error)); 

async function doChores() { // sino usamos una funcion async con los await
    //dara Uncaught SyntaxError
    try{ // sino usamos try al dar un error dara uncaught.
    const walkDogResult = await walkDog();
    console.log(walkDogResult);

    const cleanKitchenResult = await cleanKitchen();
    console.log(cleanKitchenResult);

    const takeOutTrashResult = await takeOutTrash();
    console.log(takeOutTrashResult);

    console.log("You finishèd all the chores!")
    }
    catch(error){
        console.log(error);
    }
    
}

doChores();