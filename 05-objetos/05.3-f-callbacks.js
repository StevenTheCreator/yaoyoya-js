// Los callback sirven para que se ejecute una funcion luego de otra.
// Esto sucede porque esta funcion es pasada como argumento a la otra funcion.
// Es como para q se ejecute despues de que termine una, como cuando termines ahi, sigue
// con esta.

function hola(callback){// se le pasa callback como parametro, se puede obvio con otros
    // parametros
    console.log('Hola');
    callback(); // Se coloca dentro de la funcion tambien la funcion callback.
}

function chao(){
    console.log('Chao');
}

hola(chao);

// Ej con varios varios parametros

suma(mostrarPagina, 2, 3)

function suma(callback, x, y){
    resultado = x + y;
    callback(resultado);
}

function mostrarResultado(resultado){
    console.log(resultado);
}
// EJemplo del callback oara mostrar en la pagina el resultado guardando este
// en el h1 de la pagina en html.

function mostrarPagina(resultado){
    document.getElementById('texto').textContent = resultado;
}

