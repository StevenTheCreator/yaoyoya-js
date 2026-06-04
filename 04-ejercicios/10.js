let longitud = 5;

function crearArray(n){
    array = [];
    let i = 0
    for (i ; i < n; i++){
        array[i] = i + 1;
    }
    
    return array;
}

resultado = crearArray(longitud);
console.log(resultado);