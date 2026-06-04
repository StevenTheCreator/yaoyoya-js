//Funcion para crear varios objetos de tipo usuario.
function crearUsuarios(name, email){
    return{
    email ,
    name ,
    activo: true, 
    recuperarClave: function(){
        console.log('Recuperando clave...')
    }
    }
    
}

let user = crearUsuarios('Mario Yepes', 'mario@gmail.com')
let user2 = crearUsuarios('Moco gomez','Moco@gmail.com',)// recuperarClave)

user.recuperarClave();
//recuperarClave();