const punto = {
    x:10,
    y:15,
    dibujar(){
        console.log('dibujando');
    },
};
//delete punto.dibujar;
// 
if ('dibujar' in punto){
    punto.dibujar();
}

console.log(Object.keys(punto)); // Esto devuelve el objeto en un array, con el Object.keys, se puede listar todas
// las propiedades de un objeto.
for(let llave of Object.keys(punto)){
    console.log(llave, punto[llave]); // Accediendo a las propiedades del objeto.
}
// Esto se puede tmb con otro metodo el entrie.

for(let entry of Object.entries(punto)){
    console.log(entry);
}
// tmb se puede con el for in
for(let llave in punto){
    console.log(llave, punto[llave ])
}