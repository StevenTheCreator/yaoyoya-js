import { PI, sonPares, sonImpares } from "/05-objetos/11-filter.js";
import {cubo, cuadrado} from "/05-objetos/10-map.js";


console.log(PI);

let numeros = [1,2,3,4,5,6,7];

const par = numeros.filter(sonPares);
const impar = numeros.filter(sonImpares);

console.log(par);
console.log(impar);

const cuadrao =  numeros.map(cuadrado);
const cub_o = numeros.map(cubo);
console.log(cuadrao);
console.log(cub_o);
