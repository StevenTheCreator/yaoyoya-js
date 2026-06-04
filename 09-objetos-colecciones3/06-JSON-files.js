// JSON = (JavaScript Object Notation): formato de intercambio de informa-
// ción.
// Usado para intercambiar informacion entre un servidor y una aplicacion
// web.
// JSON files {key:value}(el mas usual es como objeto) OR 
// [value1, value2, value3](pero tmb como array lo veras). O combinados.
// osea un objeto q contiene un array, o un array de objetos.
// JSON.stringify() = converts a JS object to a JSON string.
// JSON.parse() = converst a JSON string to JS Object.

const names = ["Bob Esponja", "Patricio", "Don cangrejo", "Arenita"];
const person = { "name": "Bob Esponja", "age": 30, "isEmployed": true,
    "hobbies": ["Jellyfishing", "Karate", "Cooking"]}

const people = [{ "name": "Bob Esponja", "age": 30, "isEmployed": true},{
                  "name": "Patricio", "age": 34, "isEmployed": false},{
                  "name": "Calamardo", "age": 50, "isEmployed": true},{
                  "name": "Arenita", "age": 27, "isEmployed": true}]

const jsonString = JSON.stringify(people);// array(js objc) a string.
console.log(jsonString);// Nos pasa el array como un solo string.

// Pasar JsonString a object: usaremos los mismos json files con otros 
// nombres y siendo cada uno un string usando ``:
const jsonNames = `["Bob Esponja", "Patricio", "Don cangrejo", "Arenita"]`;
const jsonPerson = `{ "name": "Bob Esponja", "age": 30, "isEmployed": true,
    "hobbies": ["Jellyfishing", "Karate", "Cooking"]}`;

const jsonPeople = `[{ "name": "Bob Esponja", "age": 30, "isEmployed": true},{
                  "name": "Patricio", "age": 34, "isEmployed": false},{
                  "name": "Calamardo", "age": 50, "isEmployed": true},{
                  "name": "Arenita", "age": 27, "isEmployed": true}]`;

const parsedData = JSON.parse(jsonNames);
console.log(parsedData); // pasamos nuestro jsonNames(string) a objeto(array)

//Buscar un archivo JSON con fetch():

fetch("names.json")// los archivos JSON para que salgan, deben estar en
// la misma ruta que nuestro index.html
    .then(response => response.json())
    .then(value => console.log(value));

fetch("people.json")
    .then(response => response.json())
    .then(values => values.forEach(value => console.log(value.name)))
    .catch(error => console.log(error));//iteran-
    //do en cada valor del json file. Podemos especificar tmb lo q queremos
    // imprimir, ej: value.name/ value.age, etc.

