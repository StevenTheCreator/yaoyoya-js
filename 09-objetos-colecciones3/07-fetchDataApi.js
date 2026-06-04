// fetch = Function used for making HTTP request to fetch resources.
// (JSON style data, images, files)
// Simplifies asynchronous data fetching in JavaScript and used for 
// interacting with APIs to retrieve and send data asynchronously over the
// web.
// fetch(url, {options}).

// fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
//     .then(response => console.log(response))//status 200(succesful)
//      status400(malo no encontrado)
//     .catch(error => console.error(error)); //HTTP response status codes
//     //validar en consola q las propiedades esten bien

//pasaremos a json
// fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
//     .then(response => response.json())
//     .then(data => console.log(data.name))// podemos especificar imprimir algo
//     // con data.name por ejemplo/ id, etc. Solo el data nos todo de pikachu
//     .catch(error => console.error(error)); 

// haremos que arroje error si nuestra propiedad de OK es false:
// fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
//     .then(response => {
//         if (!response.ok) {// que de error si no encuentra un persnje.
//             throw new Error("Could not fetch resource")
//         } 
//         return response.json();
//     }) 
//     .then(data => console.log(data.id))
//     .catch(error => console.error(error)); 

// Async/await to fetch a resource:

fetchData();

async function fetchData() {
    
    try {

       const pokemonName = document.getElementById("pokemonName").value.toLowerCase(); 
       const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
       
       if (!response.ok) {
            throw new Error("Could not fetch resource")
       }
       const data = await response.json();
       const pokemonSprite = data.sprites.front_default;
       const imgElement = document.getElementById("pokemonSprite");
       
       imgElement.src = pokemonSprite;
       imgElement.style.display = "block";

    } catch (error) {
        console.log(error)
    }

}

