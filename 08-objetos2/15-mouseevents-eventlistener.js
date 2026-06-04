// event listener = Listen for specific events to create interactive web pages
// events: click, mouseover(pasar por encima el mouse), mouseout.addEventListener(event,
// callback/anonymous function);
// objeto event = lo provee la pagina web automaticamente, por lo que no hay q crearlo nada.
// solo es llamarlo.

document.addEventListener("DOMContentLoaded", function() {
// DOMContentLoaded : hace que se ejecute primero el codigo antes q imagenes y cosas pesadas    
const myBox = document.getElementById("myBox");
const myBtn = document.getElementById("myBtn");

myBtn.addEventListener("click", event => { // Le aplicamos al boton la misma propiedad al hacer click. Para mostrar
    // que se puede hacer lo mismo con botones, todo. mouseover, mouseout.
    event.target.style.backgroundColor = "gray";
    event.target.textContent = "Jaja estas jodio😂"
});
myBtn.addEventListener("mouseover", event => { // Por medio del boton podemos modificar nuestro div:
//  simplemente concatenamos todo a nuestra constante id de myBox. Todo todito. mouse out, todo.
    myBox.style.backgroundColor = "yellow";
    myBox.textContent = "Cuidao mk😮"
})
// function changeColor(event){ // objeto event, nos lo provee el navegador(web browser) cuando
//     // pasa algo(un evento), como por ejemplo cuando clickeamos algo en la pagina.
//     //console.log(event); // cuando hacemos click generamos en consola un evento, el cual contiene
//     // informacion de todo lo que generamos con ese click, que paso exactamente.
//     event.target.style.backgroundColor = "gray"; // se coloca gris el div(myBox) al dar click. 
//     event.target.textContent = "Jaja estas jodio😂" // se cambia el texto tambien al dar click.
// }

// myBox.addEventListener("click", changeColor);
// });
// podemos hacerlo tambien con una funcion anonima:
// myBox.addEventListener("click", function(event){
//     event.target.style.backgroundColor = "gray";
//     event.target.textContent = "Jaja estas jodio😂"
// });
// Arrow function:
 myBox.addEventListener("click", event => {
     event.target.style.backgroundColor = "gray";
     event.target.textContent = "Jaja estas jodio😂"
});
// mouseover: cuando se hace el hover, se pasa el cursor por encima:
// myBox.addEventListener("mouseover", event => {
//     event.target.style.backgroundColor = "yellow";
//     event.target.textContent = "Cuidao mk😮"
// })
// mouseout: cuando dejas de estar encima con el cursor event(div en este caso):
myBox.addEventListener("mouseout", event => {
    event.target.style.backgroundColor = "hsl(160, 95%, 33%);";
    event.target.textContent = "clickeame😁";
})

});







