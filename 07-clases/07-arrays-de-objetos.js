const frutas = [{nombre: 'sandia', figura: 'ovalo', sabor: 'dulce', calorias: 100},
    {nombre: 'guineo', figura: 'alargada-curvada', sabor: 'dulce', calorias: 105},
    {nombre: 'mango_verde', figura: 'ovalada_alargada', sabor: 'acido_dulsoso', calorias:101},
    {nombre: 'naranja', figura: 'redonda', sabor: 'acido_dulsoso', calorias: 95} ];

frutas.push({nombre: 'maracayua', figura: 'redonda', sabor: 'acido_dulsoso', calorias: 95});

console.log(frutas[0].sabor);
console.log(frutas);
//frutas.pop(); // chao maracuya.

frutas.splice(0,1); // remueve posicion 0 y 1
console.log(frutas);
frutas.forEach(fruta => console.log(fruta)); // foreach para q itere y muestre cada objeto
// como en un objeto ya q van en {}
const nombresFrutas = frutas.map(fruta => fruta.nombre); //map tambien itera en cada objeto
// que se representa como fruta y extrae sus nombres, pero los muestra en consola en un [].
const saborFrutas = frutas.map(fruta => fruta.sabor);
console.log(nombresFrutas);
console.log(saborFrutas);
const figuraFrutas = frutas.filter(fruta => fruta.figura === 'redonda');// filter nos permite
// extraer las propiedades que querramos de los objetos del array, mientras que se cumpla
// la condicion que asignemos, en este caso que sea redonda.
console.log(figuraFrutas);
const maxCalorias = frutas.reduce((max, fruta) => fruta.calorias > max.calorias 
                                          ? fruta : max);
console.log(maxCalorias.calorias);// sin las calorias nos da es el array q contiene las
// calorias mayores.
