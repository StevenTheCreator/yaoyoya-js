// img slider

const slides = document.querySelectorAll(".slides img")
let slideIndex = 0;
let intervalId = null;

//initializeSlider(); llamamos la funcion q contiene la clase css q se aplica a las img
// pero es mejor que se inicie una vez cargue todo lo del DOM, entonces es mejor asi:
document.addEventListener("DOMContentLoaded", initializeSlider)

function initializeSlider(){

    if (slides.length > 0) {
        slides[slideIndex].classList.add("displaySlide");
        intervalId = setInterval(nextSlide, 5000);
    }
    
    // console.log(intervalId); comprobando si da el id, si qusieramos hacer un clear
    // podemos hacerlo accediendo por su id.

}

function showSlide(index){

    if (index >= slides.length) {
        slideIndex = 0;
    }
    else if(index < 0){
        slideIndex = slides.length -1;
    }

    slides.forEach(slide =>{
        slide.classList.remove("displaySlide")
    });
    slides[slideIndex].classList.add("displaySlide");
}
function prevSlide(){
    clearInterval(intervalId);//Hace que el intervalo de 5 seg se reinicie al undir
    // nuestro prev Button(prevSlide)
    slideIndex--;
    showSlide(slideIndex);
}
function nextSlide(){

    slideIndex++;
    showSlide(slideIndex);
}