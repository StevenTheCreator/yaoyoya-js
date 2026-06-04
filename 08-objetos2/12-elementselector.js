// Element selectors = Son los metodos utilizados para marcar y manipular elementos de un
// documento HTML.
// Te permiten seleccionar uno o multiples elementos HTML del DOM(Document Object Model)
// Osea son built-in methods del DOM. DOM(biblioteca)
// 1- document.getElementsById() // Element//null
// 2- document.getElementsClassName() // HTML collection
// 3- document.getElementsByTagName() // HTML collection
// 4- document.querySelector() // Element or null
// 5- document.querySelectorAll() // NODELIST

// document.getElementsById():
const saludo = document.getElementById('texto'); // si se coloca mal el id, en consola
// displayera NULL en el objeto error Uncaught TypeError. si es q colocarse saludo en
// un console.log(saludo) claro.
 
saludo.style.backgroundColor = "red";
saludo.style.textAling = "center";

// document.getElementsClassName():

let frutas = document.getElementsByClassName("frutas");

console.log(frutas);
frutas[0].style.backgroundColor = "yellow";
frutas[1].style.backgroundColor = "orange";
frutas[2].style.backgroundColor = "red";
// Podemos iterar en los HTML collection:
for(fruta of frutas){
    fruta.style.fontWeight = "bold"; // todas las letras bold.
}
// no se puede usar el forEach() con el html collection directamente pero si se puede
// meter el html collection en un array y una vez ahi, podemos aplicar el forEach() al
// array de esta manera:
Array.from(frutas).forEach(fruta => { // itera en el array transformado de frutas
    fruta.style.color = "hsl(108, 92%, 44%, 1.00)";
})// y le aplica color al textContent.

// document.getElementsByTagName(): 
// Colocando color a las etiquetas h4:
const h4Elements = document.getElementsByTagName("h4");
let liElements = document.getElementsByTagName("li")

h4Elements[0].style.backgroundColor = "brown";
h4Elements[1].style.backgroundColor = "green"; 
// Se puede iterar en las etiquetas: for of:
// for(let h4element of h4elements){
//     h4element.style.backgroundColor = "color"; 
// }
// for(let liElement of liElements){
//     liElement.style.backgroundColor = "hsla(149, 100%, 30%, 1.00)"
// }
// Iterando con forEach() en arrays creados(pues es la unica manera de usar el metodo
// sino es con arrays.) (tambien se puede los mismo con los h4):
Array.from(liElements).forEach(liElement => {
    liElement.style.backgroundColor = "hsla(149, 100%, 30%, 1.00)"
})

// document.querySelector(): Retorna unicamente un elemento
// Usaremos la clase de frutas como ejemplo:
frutas = document.querySelector(".frutas")// con clases empieza por ".".
// Con etiquetas, lista completa(ul, ol) o list elements(li) no. Solo clases. 
frutas.style.fontWeight = "normal"; // Se le quito el fontWeight bold a guineo y paso
// a normal que es el primer elemento.
let elemento = document.querySelector("ul");
elemento.style.fontWeight = "bold"; // solo puso bold al font de la primera ul.

// document.querySelectorAll(): Retorna un Nodelist(Es como un HTML collection con la
// excepcion de que tiene built-in Methods). Ademas son static, no se actualizan auto-
// maticamente en el DOM.

let comidaRandom = document.querySelectorAll(".comida-random");
comidaRandom[0].style.backgroundColor = "hsla(11, 82%, 26%, 1.00)"
comidaRandom = document.querySelectorAll("li"); // toma la lista
comidaRandom[1].style.backgroundColor = "hsla(77, 94%, 28%, 1.00)" // 2do elemento li
console.log(comidaRandom); // Muestra en consola que es un Nodelist de 6 elementos.
// Los nodelist como tienen built-in Methods no es necesario que se pase a un array:
comidaRandom.forEach(comida => {
    comida.style.backgroundColor = "hsla(77, 94%, 28%, 1.00)"; // todos los li con color
})