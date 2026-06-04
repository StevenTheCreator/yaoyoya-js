// Date objects = Objeto que contiene valores que representan fechas y 
// tiempo, estos objetos pueden ser cambiados y formateados.
// Estructura: Date(year, month, day, hour, minute, second, ms)

const fecha = new Date(2036, 1, 1, 0, 0, 0, 1); // sino agregamos parametros(osea new Date()<- vacio) 
// de una hora que querramos, entonces mostrara la fecha actual de nuestro pc. Pero si 
// le agregaremos.
// tambien podemos pasar el tiempo pero como string dentro de los parentesis, asi:
// const fecha = new Date("2030-01-02T12:00:00Z")
const año = fecha.getFullYear();
const mes = fecha.getMonth();
const dia = fecha.getDate() // getDate pq getDay, da un valor raro ahi, otro numero. este
// si da el dia del mes.
const hora = fecha.getHours();
const minutos = fecha.getMinutes();
const segundos = fecha.getSeconds();

console.log(segundos);
console.log(minutos);
console.log(hora);
console.log(dia);
console.log(mes);
console.log(año);
console.log(fecha);

// tambien podemos setear el date desde fuera
 
const date = new Date();

date.setFullYear(2034);
date.setMonth(12);
date.setDate(31)
date.setHours(12);
date.setMinutes(59);
date.setSeconds(59);

console.log(date); // da

if (fecha > date){
    console.log('Feliz Año Nuevo')
}else{
    console.log('1...')
}