let array = [{
    id: 1,
    nombre: 'Rodo',
},{
    id: 2,
    nombre: 'Moro',
},{
    id: 3,
    nombre: 'Poto',
}
]

function toPairs(arr){
    pares = [];
    for(indice in arr){
        let elemento = arr[indice];
        pares[indice]= [elemento.id, elemento]
    }
    return pares;
}

let resultado = toPairs(array);
console.log(resultado);