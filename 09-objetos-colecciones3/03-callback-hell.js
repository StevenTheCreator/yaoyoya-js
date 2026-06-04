// Callback hell/encadenados = Situacion en javascript en donde tenemos 
// muchos callbacks nested within other callbacks, hasta el punto que el
// codigo es dificil de leer.
// Old pattern to handle asynchronous functions.
// Use Promises + async/await to avoid Callback hell.

// Funciones Asincronicas/asynchronous
// function task1(){
//     setTimeout(() => {
//         console.log("Task 1 complete");
//     }, 2000);
// }

// function task2(){
//     setTimeout(() => {
//         console.log("Task 2 complete");
//     }, 1000);
// }

// function task3(){
//     setTimeout(() => {
//         console.log("Task 3 complete");
//     }, 3000);
// }

// function task4(){
//     setTimeout(() => {
//         console.log("Task 4 complete");
//     }, 1500);
// }

// task1();
// task2();
// task3();
// task4();
// console.log("All task complete");// se completa todo en desorden.

// Si queremos un orden debemos usar los callback:
function task1(callback){
    setTimeout(() => {
        console.log("Task 1 complete");
        callback();// primero ejecuta el task con su timeout y luego llama
        //  al callback(), esta es la clave de todo mijo.
    }, 2000);
}

function task2(callback){
    setTimeout(() => {
        console.log("Task 2 complete");
        callback();
    }, 1000);
}

function task3(callback){
    setTimeout(() => {
        console.log("Task 3 complete");
        callback();
    }, 3000);
}

function task4(callback){
    setTimeout(() => {
        console.log("Task 4 complete");
        callback();
    }, 1500);
}
//haremos que funcionen en orden
task1(()=>{
    task2(()=>{
        task3(()=>{
            task4(()=>{
                console.log("All task completed");
            })
        })
    });
});
