let i = 0;
for (i; i < 10; i++){
    
    if(i % 2 == 0){ // tmb se podia i % 2 !== 0 sin tener q usar continue.
        continue;
    }
    console.log('Impar', i);
}