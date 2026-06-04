// Los rest parameters(...) permiten a una funcion trabajar con x cantidad de argumentos 
// colocandolos en un array. A diferencia del spread q coge un array y lo expande en 
// diferentes elementos. Este coge los elementos y los zampa en el array.

function enLaNevera(...comidas){ // Aqui se coloca el rest parametro, este acepta any number of arguments.
 //   console.log(comidas); // muestra los valores de las distintas variables o constantes en un array
    console.log(...comidas) // Aqui combinaremos el rest con el spread, haciendo que lo q se almaceno en el array,
    // lo muestre en elementos separados
    // tmb se puede que retorne y se imprima por fuera.
    //return comidas;
}

const comida1 = "Arroz Chino"
const comida2 = "Queso"
const comida3 = "Jamon"
const comida4 = "Jugo"
const comida5 = "Mazamorra"

enLaNevera(comida1, comida2, comida3, comida4, comida5);

// const comias = enLaNevera(comida1, comida2, comida3, comida4, comida5);
//console.log(comias); se imprime la variable donde se almacena lo retornado.

function suma(...numeros){
    let resultado = 0
    for(let numero of numeros){
        resultado += numero;
    }
    return resultado;
}

const total = suma(1, 3, 5);

console.log(`la totalidad que tienes es $${total}`);

function obtenerPromedio(...numeros){
    let resultado = 0
    for(let numero of numeros){
        resultado += numero;
    }
    return resultado/ numeros.length;
}

const total2 = obtenerPromedio(75, 64, 50, 100, 32)

console.log(total2);

function combinarStrings(...strings){
    return strings.join(" "); 
}

const nombreCompleto = combinarStrings('Cabeza e ñame', 'Jose', 'Cuenu', 'Galarga');
console.log(nombreCompleto);