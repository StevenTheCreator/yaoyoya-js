let usuario = {
    id: 1,
    nombre: 'Cadlo',
    edad: 12,
};
// Como en el for of que es para las listas, el for in es para los objetos, en este caso vamos a iterar las
// propiedades de dicho objeto, pero solo los nombres.
for(propiedad in usuario){
//  console.log(propiedad); // este solo muestra el nombre de las propiedades
    console.log(propiedad, usuario[propiedad]);//Este ademas del nombre si mostraria los valores de las propiedades.
}
// Se puede hacer tmb uso de este como el for of, pero es mejor usarlo el of igual aqui va:
let animales = ['Leon', 'Golero', 'Cotorro'];
for(indice in animales){
    console.log(indice, animales[indice]);
}