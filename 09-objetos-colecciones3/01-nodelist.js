//nodelist = coleccion Static de elementos HTML by(id, class, element(type/tipo de elemento)).
// Se usa(crea) con el querySelectorAll().
// Similar a un array, pero sin los metodos(map, filter, reduce). Tienen forEach at leats.
// Nodelist wont update to automatically reflect changes. Ej: Si se quiere remover un 
// elemento del DOM y esta dentro de un nodelist, toca removorlo tambien separadamente
// del Nodelist.

let buttons = document.querySelectorAll(".myBtns");

console.log(buttons); // nos muestra en consola nuestra nodelist(donde si detallas bien
// muestra los metodos que se pueden usar(en las nodelist claro) y demas propiedades como
// el lenght).

buttons.forEach(button =>{
    button.style.backgroundColor = "gray";
    button.textContent += "💓"; // adicionar algo al texto del boton. 
})

// Click event listener nodelist:

buttons.forEach(button =>{
    button.addEventListener("click", event => {
        event.target.style.backgroundColor = "yellow"; //cambio de color al hacerle click.
    })
})

// Mouseover & mouseout eventlistener nodelist:

buttons.forEach(button => {
    button.addEventListener("mouseover", event =>{ 
        event.target.style.backgroundColor = "purple";// cambia a color morado al pasar
        // el cursor por encima del button.
    })
})

buttons.forEach(button => {
    button.addEventListener("mouseout", event =>{ 
        event.target.style.backgroundColor = "chocolate"; // hacemos que retorne a su color
        // al quitar el cursor(mouseout).
    })
})

// Añadir un elemento al Nodelist:

const newBtn = document.createElement("button"); // step 1: crearlo
newBtn.textContent = "Button5"; //step 2: añádirle sus propiedades css correspondientes.
newBtn.classList = "myBtns"; // el textContent y la clase a la q iria(classList).
document.body.appendChild(newBtn);// step 3: Añadirlo al DOM.
// OJO:
console.log(buttons);// si lo imprimimos en consola aun siguen saliendo 4 elementos en el
// nodelist, a pesar de aparecer en el DOM. Esto explica el porque los Nodelist son una
// coleccion Static, es decir no se actualizaran automaticamente to reflect changes to 
// the DOM. Asi sea que nuestro nuevo boton este en el DOM, tenemos que añadirlo 
// manualmente asi:
// Eso si, se debe tener declarada nuestra nodelist con let, como lo tenemos al comienzo:
// let buttons = document.querySelectorAll(".myBtns");
// Ahora si va: Actualizar nodelist(con nuevo elemento creado):

buttons = document.querySelectorAll(".myBtns"); // volvemos a declarar la variable(es 
// posible al ser let).
console.log(buttons); // Y con eso ya deben salir los 5 nodelist. 😁
// Entonces para actualizar solo volver a declarar con el querySelectorAll, y la clase.

// REMOVER ELEMENTO AL HACERLE CLICK:

// buttons.forEach(button =>{
//     button.addEventListener("click", event => {
//         event.target.remove(); // remueve el boton clickeado del DOM, porque en consola
//         // siguen saliendo en el Nodelist, para que no salgan abria q actualizar manual
//         // de nuevo con el querySelectorAll.
//         buttons = document.querySelectorAll(".myBtns");
//         console.log(buttons); // Muestra en vivo como se eliminan los elementos de NL
//         // en consola.
//     })
// })




