// DOM = Document Objetc Model, es el objeto que representa la pagina que puedes ver en 
// tu navegador(web browser) proveendo una API para que puedas interactuar en ella.
// El navegador crea/construye el DOM al momento que carga el documento HTML que estemos
// usando, y estructura todos sus elementos en forma de arbol(tree-like-representation).
// Con JavaScript podemos acceder al DOM para dinamicamente cambiar el contenido, la 
// estructura y el estilo de la pagina web.

username = "";
const wasap = document.getElementById("texto");

wasap.textContent += username === "" ? ' Invitado' : username; // agregando contenido al
//h1
// Tambien podemos cambiar el titulo de la pagina desde aca
document.title = "Pagina chevere";
// Modificar el background del body:

document.body.style.backgroundColor = "hsl(0, 0%, 50%)"// Es decir todo es posible.
// pero debes saber que es lo que quieres hacer para hacerlo como mejor te parezca.