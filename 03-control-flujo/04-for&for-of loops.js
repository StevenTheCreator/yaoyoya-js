// El for es como el while pero todo se deja claro en una sola linea siguien la estructura de orden del for.
// Declaracion de la variable; condicion; iteracion. Todo separado dentro de los parentesis con el ";".
for (let i = 1; i <= 10; i++){
    console.log(i)
}
// FOR OF
// Este sirve por ejemplo si tenemos una lista, y queremos iterar los elementos de esta, se crea una variable nueva
// que se relacione con la lista y el of indica que se relaciona a esta, con esto esta variable va a almacenar 
// cada valor de la lista en la iteracion.
let animales = ['Morrocoya', 'Moncholo', 'Chontaduro'];

for (let animal of animales){
    console.log(animal);
}

// Tambien se puede hacer algo igual pero con el While.

let j = 0;
while(j < animales.length){
    console.log(animales[j]); // Aqui empieza desde la posicion 0, que es la posicion 1 en la lista, como sabemos.
    j++;
}