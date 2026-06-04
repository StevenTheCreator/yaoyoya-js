//DOM navigation = Es el proceso de navegar por la estructura de un documento HTML por
// medio de JavaScript. Hay que proyectarse que es un arbol genealogico. (tree-navigation).

// .firstElementChild
// .lastElementChild
// .nextElementSibling
// .previousElementSibling
// .parentElement
// .children

// .firstElementChild = Permite manipular el primer elemento(que se le puede decir hijo), de
// una lista:
// const elemento = document.getElementById("frutas");
// const firstChild = elemento.firstElementChild;
// firstChild.style.backgroundColor = "hsla(48, 100%, 50%, 1.00)";

// Podemos hacerlo con el .querySelectorAll y iterar cada elemento con el forEach(), para
// hacer que el 1ero de cada lista tenga color.
let ulElements = document.querySelectorAll("ul");
ulElements.forEach(ulElement => {
    const firstChild = ulElement.firstElementChild;
    firstChild.style.backgroundColor = "hsla(48, 100%, 50%, 1.00)";
});

// .lastElementChild = Permite manipular el ultimo elemento(que se le puede decir hijo), de
// una lista:
// const elemento = document.getElementById("vegetales");
// const lastChild = elemento.lastElementChild;// Ultimo elemento de vegetales.
// lastChild.style.backgroundColor = "hsla(108, 87%, 29%, 1.00)";

ulElements = document.querySelectorAll("ul"); // pasamos todo a un nodelist.
ulElements.forEach(ulElement =>{ // lo mismo, con el ultimo.
    const lastChild = ulElement.lastElementChild;
    lastChild.style.backgroundColor = "hsla(108, 87%, 29%, 1.00)";
})

// .nextElementSibling = Permite manipular a el hermano siguiente(sibling) del elemento 
// seleccionado, es decir trabaja con el siguiente elemento al seleccionado.
// OJO: si el elemento seleccionado ya es el ultimo elemento(ultimo hermano/lastChild)
// entonces no hace ninguna accion.
let elemento = document.getElementById("mango");// Aqui seleccionamos un hijo de las ul(mango)
// podemos tambien seleccionar los id no solo de los hijos de las listas, sino de las listas
// como tal, las cuales son hijas de body. (Es como un arbol genealogico, asi hay q ver el
// DOM).
// ejemplo = const elemento = document.getElementById("frutas"); Esta linea en ves de la de
// que esta la linea 41, y lo que haria seria poner de rojo la ul de vegetales, el bloque ul.
const nextSibling = elemento.nextElementSibling;
nextSibling.style.backgroundColor = "red"; // El que le sigue a mango es fresa.

// .previousElementSibling =  Permite manipular a el hermano anterior(sibling) del elemento 
// seleccionado, es decir trabaja con el anterior elemento al seleccionado.
// OJO: si el elemento seleccionado ya es el primero elemento(primer hermano/firstChild)
// entonces no hace ninguna accion.
elemento = document.getElementById("pimenton"); // Hijo de la ul:vegetales al igual que en
// el caso anterior podemos usar las listas por ejemplo vegetales o postres, no podemos con
// frutas pq no hay nada antes suyo.
const previousSibling = elemento.previousElementSibling;
previousSibling.style.backgroundColor = "purple";

// .parentElement = Permite manipular al Padre de elemento seleccionado.

elemento = document.getElementById("frutas"); // hacemos que la ul(padre) que contiene a 
const padre = elemento.parentElement; // naranja (su hijo) sea color orange(naranja).
padre.style.backgroundColor = "orange"; //Pero tambien podemos obviamente seleccionar a los
// id de las de las ul, y entonces el parentElement seria ahora el body, que es donde estan
// contenidas las ul(hijo), siendo el body(padre) el que seria color naranja en su totalidad.
console.log(padre);//miramos la consola
// .children = Permite retornar/manipular todo los hijos(children) del elemento seleccionado.

elemento = document.getElementById("postres");
const children = elemento.children; // los children son HTML collection lo que indica que
// para ser iterados, deben ser pasados a un array. Hay q hacer estoy ya q por lo general
// los hijos son varios y se quiere q sean del mismo color casi siempre.
// Array.from(children).forEach(child => {
//     child.style.backgroundColor = "brown";
// }); // hacemos todos los hijos de la ul postres cafes(brown).
// Pero tambien podemos seleccionar un hijo individual con los index(indice):
children[0].style.backgroundColor = "brown"; // solo el hijo[0] osea pastel se pone brown.

