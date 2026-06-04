let i = 0;
while (i < 4){ // Ciclo while, numeros pares.
    if (i % 2 == 0){
        console.log(i);
    }
    i++; // Si se comenta esta linea entera el loop seria infinito.
}

do{ // El do while evalua la condicion a lo ultimo, entonces primero realiza el codigo, y evalua la condicion para ver
    // si continua o no, en cambio el while no empieza si la condicion no se cumple. Thats the difference. 
   if (i % 2 == 0){
        console.log(i);
    }
    i++; 
} while (i < 4);