// event listener = Listen for specific events to create interactive web pages
// events: keydown(pressing the key), keyup(realease the key), 
// keypress(no es recomendable pq es muy incompabible).
// document.addEventListener(event, callback/function)

// document.addEventListener("keydown", event => {
//     console.log(`Key down = ${event.key}`); // la key property retorna el valor de la tecla presionada
//     // si la dejamos presionado se va sumando cule poco en consola*(la tecla).
// });

// document.addEventListener("keyup", event => { // cuando soltamos la tecla
//     console.log(`Key up = ${event.key}`); // la muestra en consola.
// });

const myBox = document.getElementById("myBox");

// cambios a un div(box) con presionar y releasear la tecla:

// document.addEventListener("keydown", event => {
//     myBox.textContent = "🤯";
//     myBox.style.backgroundColor = "tomato"; 
// });

// document.addEventListener("keyup", event => {
//     myBox.textContent = "🥰";
//     myBox.style.backgroundColor = "aqua"; 
// });

// movimientos al div con presionar y releasear la tecla:
const moveAmount = 10;
let x = 0;
let y = 0;

document.addEventListener("keydown", event => {
     myBox.textContent = "🤯";
     myBox.style.backgroundColor = "tomato"; 
});
document.addEventListener("keyup", event => {
     myBox.textContent = "🥰";
     myBox.style.backgroundColor = "aqua"; 
});

// haremos que nuestro div solo funcione con las teclas = ◀🔼🔽▶
document.addEventListener("keydown", event => {
    event.preventDefault();// hace q se tomen medidas si no se puede manejar el evento
    // en este caso hace que el div se salga de la pantalla si nos pasamos.
    if(event.key.startsWith("Arrow"))
        switch(event.key){
            case "ArrowUp":
                y -= moveAmount;
                break;
            case "ArrowDown":
                y += moveAmount;
                break;
            case "ArrowLeft":
                x -= moveAmount;
                break;
            case "ArrowRight":
                x += moveAmount;
                break;
    }
    myBox.style.top = `${y}px`;
    myBox.style.left = `${x}px`;
})