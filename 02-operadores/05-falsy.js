// Short-Circuit- Corto Circuitos:

//false
// 0
// ''
//null 
// Undefined
// NaN

//let nombre = ''; // Haria que username sea 'Anonimo'
let nombre = 'Carlos'

let username = nombre || 'Anonimo'; // Este corto circuito que usa el operador OR || nos dice que el username sera
// determinado segun si nombre es true, es decir si se le asigna un valor usara este valor como username, en cambio
// sino tiene nada, arroja false pq esta vacio, entonces usara 'Anonimo'.
console.log(username);

// En cambio AND &&, se es con funciones, y si su primer llamado es true entonces mostrara ambas funciones, pero si
// false solo mostrara la primera en el llamado.
function backache(){
    console.log('Soy una funcion');
    return false;
}
function stomache(){
    console.log('Yo otra')
    return false;
}
let brain =  backache() && stomache();
