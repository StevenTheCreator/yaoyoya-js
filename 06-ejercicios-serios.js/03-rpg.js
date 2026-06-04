// RANDOM PASSWORD GENERATOR.

function generatePassword(length, includeLowerCase, includeUpperCase, includeNumbers, includeSymbols){
    const lowercaseChars = "abcdefghijklmnñopqrstuvwxyz"
    const uppercaseChars = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ"
    const numberChars = "0123456789"
    const symbolChars = "!@#$%^&*(){}[];:''<>/?,._-=+" 
    let allowedChars = "";
    let password = "";

    allowedChars += includeLowerCase ? lowercaseChars : "";// Si minusculas es true, se agregan
    // los lowercaseChars, los mismo con los de 3 deabajo sig.
    allowedChars += includeUpperCase ? uppercaseChars : "";
    allowedChars += includeNumbers ? numberChars : "";
    allowedChars += includeSymbols ? symbolChars : "";

    if(length <= 0){
        return "Password lenght must be at least 1"
    }
    if(allowedChars === 0){
        return `(At least 1 set of characters needs to be selected)`
    }
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
        
    }

    return password;
}

const passwordLenght = 12;
const includeLowerCase = true;
const includeUpperCase = true;
const includeNumbers = true;
const includeSymbols = true;

const password = generatePassword(passwordLenght, 
                                  includeLowerCase, 
                                  includeUpperCase, 
                                  includeNumbers, 
                                  includeSymbols);
                    
console.log(`Generate password ${password}`);