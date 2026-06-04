function nombreResolucion(ancho, alto){
    if (ancho < 1280 && alto < 720){
        return false;
    }else if(ancho >= 7680 && alto >= 4320){
        return '8K';
    }else if(ancho >= 3840 && alto >= 2160){
        return '4K';
    }else if(ancho >= 2560 && alto >= 1440){
        return 'WQHD';
    }else if(ancho >= 1920 && alto >= 1080){
        return 'FHD';
    }else if(ancho >= 1280 && alto >= 720){
        return 'HD';
    }else{
        return 'Resolucion no valida/ no encontrada';
    }
}


let nombre = nombreResolucion(1280, 2000);
console.log(nombre);