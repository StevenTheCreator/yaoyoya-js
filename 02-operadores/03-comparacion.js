let a = 10;

console.log(a > 5);
console.log(a < 5);
console.log(a >= 5);
console.log(a <= 5);
// el = solo es solo para cuando se asigna un valor a una variable/const/
console.log(a == 10);
console.log(a != 10); // Diferente pero no come de tipo
console.log(a == '10'); // Es igual porque el == no come de tipo de dato.
// Es preferible usar los siguientes:
console.log(a === '10'); // La triple igualdad si valida el tipo de dato por lo tanto da False.
console.log(a !== '10'); // Como el tipo de dato si es diferente, entonces True.