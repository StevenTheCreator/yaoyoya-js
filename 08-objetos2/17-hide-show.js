
const myBtn = document.getElementById("myBtn");
const myImg = document.getElementById("myImg");

myBtn.addEventListener("click", event => {
    //Toggle between hiding and showing an element.
     if(myImg.style.display === "none"){// Haremos que si nuestra imagen esta como "none"
    //     // la muestre otra vez como block.
         myImg.style.display = "block";
         myBtn.textContent = "Hide"; // Y que el texto vuelva a Hide.
     }else{
         myImg.style.display = "none"; // Hacemos que al hacer click al boton
     // desaparezca la img.
         myBtn.textContent = "Show"; // y texto del boton cambie a Show(mostrar), sugiri-
         // endo hacer click para mostrar de nuevo todo.

    }
    // Tambien se puede con visibility: podemos usar la q queramos depende el proyecto.
    // if(myImg.style.visibility === "hidden"){
    //     myImg.style.visibility = "visible";
    //     myBtn.textContent = "Hide";
    // }else{
    //     myImg.style.visibility = "hidden";
    //     myBtn.textContent = "Show";
    // }

    // La diferencia entre ambos es q display es como si desapareciese la imagen haciendo
    // q si el boton esta abajo de la imagen, al esta desaparecer el boton se acomode en la
    // pagina en el espacio q ocupaba la imagen, y visibility no desaparece la img, sino
    // solo la oculta, osea sigue ocupando su espacio.
    
})