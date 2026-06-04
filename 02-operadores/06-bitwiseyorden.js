// decimal = 0,1,2,3,4,5,6,7,8,9
//Binarios = 0,1
// bit = 0 1
// Byte = 8 bits
// Byte = 00000000 --> 0
// Byte = 00000001 --> 1
// Byte = 00000010 --> 2
// Byte = 00000011 --> 3
// Byte = 00000100 --> 4
// Byte = 00000101 --> 5
// Byte = 00000110 --> 6

console.log(1 | 3); //00000011 // bitwise lo que es, es que toma las posiciones de los 1 segun los numeros que los 
// representen en su byte.
console.log(1 | 4); // 00000101, el numero 4 en Bytes tiene un solo 1 en la posicion 6(contando de izq a der) y el
// numero 1 tiene el 1 en la posicion 8, entonces mezclando ambos da el Byte numero 5 es decir: 00000101.
console.log(3 | 5); //00000111

// En cambio con el and &,  va a validar que los 1 de ambos numeros matcheen en posicion, sino matchea ninguno
// entonces da 0
console.log(1 & 3); // matchean en la posicion 8 de ambos unicamente, con lo cual seria el byte numero 1 como resultado
console.log(1 & 4); // no matchean ninguno en ninguna posicion = 0
console.log(3 & 5); // same as the previous = 0

let resultado = 8/2*(2+2); // primero los parentesis, 2do division. y luego sobrantes
console.log(resultado); // 16