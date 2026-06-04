function cualEsMayor(a, b){
    if(a > b){
        return a;
    }else if(a === b){
        console.log('Son iguales');
    }else{
        return b;
    }
}

let mayor = cualEsMayor(10, 10);
console.log(mayor); 