// classList = Es una propiedad de los elementos de JavaScript que se usa para interac-
// tuar with an element's list of classes (css classes).
// Te permite hacer clases reutilizables para muchos de tus elementos en tu pagina web.
// add();
// remove();
// toggle(Remove if present, Add if not)
// replace(oldClass, newClass)
// contains()

//Aca comprobamos que nuestras clases css son reutilizables. Las usamos tanto en nuestro
// elemento myH1 como en nuestro myBtn.
const myH1 = document.getElementById("myH1");
myH1.classList.add("enabled")
// reutilizamos nuestro eventListener de la linea 45 reemplazando con myH1:
myH1.addEventListener("click", event =>{
// contains(): Validara si un elemento contiene una clase, si es asi retornara True, sino
// false:
    if(event.target.classList.contains("disabled")){ // Si clickeamos nuestro elemento y
        // es la clase disabled, le añadiremos este texto:
        event.target.textContent += "👺💀"
    }else{
        event.target.classList.replace("enabled", "disabled"); //Al darle click reempla-
        //zamos la clase enabled por disabled(con todo y sus css propierties claro esta).
    }
  // inspeccionando nuestro H1 debe salir disabled con el click.  
})
// Classlist css a Nodelist de botones=
const buttons = document.querySelectorAll(".myBtns");
buttons.forEach(button =>{
    button.classList.add("enabled");//añadimos el enabled
}) // Podemos removerle la clase de igual manera con remove:
// buttons.forEach(button =>{
//     button.classList.remove("enabled");//añadimos el enabled
// })
// Para aplicar la clase .hover(mouseover)
buttons.forEach(button => {
    button.addEventListener("mouseover", event =>{
        event.target.classList.toggle("hover");
    })
})
//mouseout(dejas de pasar el cursor encima):
buttons.forEach(button => {
    button.addEventListener("mouseout", event =>{
        event.target.classList.toggle("hover");
    })
})
// enabled por disabled al hacer click en los buttons/nodelist
// con el replace:
buttons.forEach(button =>{
    button.addEventListener("click", event =>{

        if(event.target.classList.contains("disabled")){
            event.target.textContent += "💀👺";
        }else{
            event.target.classList.replace("enabled", "disabled");
        }

        
    })
})

const myBtn = document.getElementById("myBtn");
myBtn.classList.add("enabled") // Añadiendo la clase creada en CSS al nuestro elemento.
// 🧐👁👀 si inspeccionamos nuestro button(elemento) en consola, veremos la clase a la
// que pertenece.
//myBtn.classList.remove("enabled") // Asi se elimina una clase de un elemento.

//myBtn.classList.add("hover"); no funciona como hover en si, sino como hicieramos lo mismo
// q con la clase enabled, para q funcione como hover toca añadir el mouseover:
// myBtn.addEventListener("mouseover", event =>{
//     event.target.classList.add("hover");
// })
// Y para que al dejar de pasar el cursor encima vuelva a su estado normal usamos el
// querido mouseout con el metodo remove de nuestra propiedad classList:
// myBtn.addEventListener("mouseout", event =>{ 
//     event.target.classList.remove("hover");
// })

// toggle: funciona como el add y el remove, remueve la clase si esta presente y sino la
// añade:
// myBtn.addEventListener("mouseover", event =>{
//     event.target.classList.toggle("hover");
// })
// myBtn.addEventListener("mouseout", event =>{ 
//     event.target.classList.toggle("hover");
// })

// replace(oldClass, newClass): Remplazar una clase por otra:
// Esta funciona con la linea 11 que tenemos alla arriba: 
// myBtn.classList.add("enabled")
myBtn.addEventListener("click", event =>{
// contains(): Validara si un elemento contiene una clase, si es asi retornara True, sino
// false:
    if(event.target.classList.contains("disabled")){ // Si clickeamos nuestro elemento y
        // es la clase disabled, le añadiremos este texto:
        event.target.textContent += "👺💀"
    }else{
        event.target.classList.replace("enabled", "disabled"); //Al darle click reempla-
        //zamos la clase enabled por disabled(con todo y sus css propierties claro esta).
    }
    
})

