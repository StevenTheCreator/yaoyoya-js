// Los switch sirven para tener distintos casos depende de lo que suceda, son mas utiles que el if else para 
// distintas situaciones/Casos, que ya sean demasiados, funciona colocando en los () del switch la variable o valor
// que queramos evaluar, luego se abre los los {} para dentro de ellos colocar todos los posibles casos que querramos
// evaluar. A cada caso se le asigna(seguido de un espacio) la posibilidad que le corresponda, y en base a eso,
// ejectura una accion( puede ser un console.log, un return(que no estoy seguro si corta el switch sin necesidad
// de un break)), o que aumente o decremento algo tmb creo xd. 
let accion = 'JeJe';

switch (accion){
    case 'Comer':
        console.log('Comiendo');
        break; // Se debe colocar obligatoriamente practicamente porque sino va a mostrar (si es queremos que muestre
        // por lo general es asi pues), todo los cases y pues no se quiere eso pq solo queremos que haga lo que 
        //corresponde.
    case 'Correr':
        console.log('Corriendo'); 
    default: // Este sirve para que de una respuesta en caso de que lo que envie la variable accion no exista en 
    // los cases del switch.
        console.log(`${accion} no es una accion`) // Usa ' ' o " " para cadenas(strings) simples.
// Usa ` ` cuando necesites insertar variables o escribir texto en varias líneas, como es el ejemplo dado.
// se usan asi: `${variable} se coloca la variable dentro de los {} y mostrara lo q contenga junto al string`
}

let puntaje = 20;
let calificacion;
switch (true) {
    case puntaje >= 100:
        calificacion = 'SUPER A, eres la verga';
        break;
    case puntaje >= 90:
        calificacion = 'A';
        break;
    case puntaje >= 75:
        calificacion = 'B';
        break;
    case puntaje >= 50:
        calificacion = 'C';
        break;
    case puntaje >= 30:
        calificacion = 'D';
    case puntaje < 30:
        calificacion = 'Vales verga';
        break; 
    default:
        calificacion = 'O vas pa la nasa, o pa fuera';
        break;
}
console.log(calificacion);