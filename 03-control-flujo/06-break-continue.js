// el break y el continue se puede hacer tanto con for, como do while, for in, for of....
let i = 0;

while(i < 6){
    i++;
    if(i === 2){
        continue; // No se mostraria el 2 pq dice, si i es igual a 2 continua esa monda y ya!.
    }
    if(i === 4){
        break; // Aca corta el loop, dice si i es igual a 4 acaba esa vrga.
    }
    console.log(i);
}