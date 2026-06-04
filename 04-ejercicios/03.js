function getByInx(arr, idx){
    if (idx < 0 || arr.length <= idx ){
        return 'Numero no disponible en el arreglo';
    }
    return arr[idx];
}
let resultado = getByInx([1, 2], 2);
console.log(resultado);