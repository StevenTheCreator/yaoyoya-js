// ------------ Ejemplo 1 <h1> ---------

// Paso 1: Crear el elemento.
const newH1 = document.createElement("h1");

// Paso 2: Añadir atributos/propiedades
newH1.textContent = "Te quiero, porfavor permiteme vivir cada segundo contigo a plenitud";
newH1.id = "myH1"// le creamos un id al h1.
newH1.style.color = "red";
newH1.style.textAlign = "center";



// Paso 3: Añadir/Concatenar elemento al DOM

//document.body.append(newH1); // Lo crea como lastChild(ultimo hermano), si queremos que
// sea el primer hermano(primer hijo/firstChild) entonces se usa:
//document.body.prepend(newH1);// Sale antes que los div. Primer hijo/firstChild
// Podemos hacer tambien que nuestro h1 vaya dentro de un box(div) haciendo el append con el id:
document.getElementById("box1").append(newH1); // lastChild de box1 (<p> es el first)
// prepend para que este primero al <p>
// Para colocar nuestro h1 entre medio del box1 y box2 (divs) seria asi:
// const box2 = document.getElementById("box2");
// document.body.insertBefore(newH1, box2);
// Podemos tambien por la clase, nodelist:
// const boxes = document.querySelectorAll(".box")
// document.body.insertBefore(newH1, boxes[0]);// Se indica con un indice donde queremos que vaya


// Remover elemento HTML.
//document.body.removeChild(newH1); // remueve el h1 del body.
document.getElementById("box1").removeChild(newH1); // lo remueve del box(div) donde se encuentra

// EJEMPLO CON LISTAS:
// 1
const newListItem = document.createElement("li");

//2
newListItem.textContent = "coco";
newListItem.id = "coco";
newListItem.style.fontWeight = "bold"
newListItem.style.backgroundColor = "blue"

//3
//document.body.append(newListItem); // añadir el li como lastChild en el body(fuera de la lista es hijo de body)

document.getElementById("frutas").append(newListItem); // lastChild de la lista frutas(padre)
// prepend para que sea firstChild

// Para que este entre medio de un elemento de la lista:

// const mango = document.getElementById("mango"); // antes de mango(la q queramos)
// document.getElementById("frutas").insertBefore(newListItem, mango);

// const listItems = document.querySelectorAll("#frutas li"); // Hacemos que frutas sea padre
// // y una ves en frutas hacemos que el newListItem sea el primerHijo/firstChild.
// document.getElementById("frutas").insertBefore(newListItem, listItems[0]);

// Para eliminar el list item:
document.getElementById("frutas").removeChild(newListItem); // se selecciona el id de la lista
// frutas y se elimina de igual manera que los anteriores, con el metodo removeChild.