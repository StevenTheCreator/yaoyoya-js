//solucion copilot
// let array = [2, 5, 7, 15, -5, -100, 55];

// function getMenorMayor(arr) {
//     let menor = arr[0];
//     let mayor = arr[0];

//     for (let num of arr) {
//         if (num < menor) menor = num;
//         if (num > mayor) mayor = num;
//     }

//     return [menor, mayor];
// }

// let numeros = getMenorMayor(array);
// console.log("Menor:", numeros[0]); // -100
// console.log("Mayor:", numeros[1]); // 55

// Solucion HolaMundo, mejor opcion, con uso de ternarios en el loop for.

let array = [2, 5, 7, 15, -5, -100, 55];
function getMenorMayor(arr) {
    let menor = arr[0];
    let mayor = arr[0];
    for (num of arr) {
        menor = menor < num ? menor : num;
        mayor = mayor > num ? mayor : num;
    }
    return [menor, mayor];
}
let numeros = getMenorMayor(array);
console.log(numeros);