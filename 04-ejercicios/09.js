pairs = [
    [1,{name: 'Juan'}],
    [2,{name: 'Rodo'}],
    [3,{name: 'Mane'}],
]

function toCollection(arr){
    collection = [];
    for(idx in arr){
        let elemento = arr[idx];
        collection[idx] = elemento[1];
        collection[idx].id = elemento[0];
    }
    return collection;
}
let resultado = toCollection(pairs);
console.log(resultado);
