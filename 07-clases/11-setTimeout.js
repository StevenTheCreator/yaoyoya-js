// setTimeout()= Es una funcion que te permite ejecutar otra funcion por medio del callback
// pero luego de un tiempo(milisegundos) el cual podemos asignar como queramos.
// Estructura = setTimeout(callback, delay);

function diHola(){
    window.alert('Hola');
}

//setTimeout(diHola, 3000);

// tambien se puede con una funcion anonima:

const timeoutId = setTimeout(function(){window.alert('adios'), 5000});
// setTimeout(() => window.alert('adios'), 5000); // Arrow function tmb.
// se puede cancelar la ejecion del setTimeout antes de q se ejecute con el:
clearTimeout(timeoutId) // hay q pasarle en los () la variable a cancelar(el id).
// No se muestra el adios.
// Crearemos un boton en html el cual al darle click ejectue la sig funcion:

let timeOutId;

function startTimer(){
    timeOutId = setTimeout(function(){window.alert('Iniciando...')}, 3000); // al darle click la venta-
    //na mostrara ese mensaje en 3 seg. 
}

function clearTimer(){
    clearTimeout(timeOutId); // no pasa nada con el startTimer(), si le damos click antes
    // de los 3 seg.
}