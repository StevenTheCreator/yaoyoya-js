// Conversor de temperaturas.
const textbox = document.getElementById("textbox");
const toFahrenheit = document.getElementById("toFahrenheit");
const toCelcius = document.getElementById("toCelcius");
const result = document.getElementById("result")
document.getElementById("textbox");
let temperatura;

function convert(){
    if(toFahrenheit.checked){
        temperatura = Number(textbox.value);
        temperatura = temperatura * 9 / 5 + 32;
        result.textContent = temperatura.toFixed(1) + "°F"
    }else if(toCelcius.checked){
        temperatura = Number(textbox.value);
        temperatura = (temperatura - 32)*(5/9);
        result.textContent = temperatura.toFixed(1) + "°C"
    }
    else{
        result.textContent = "Selecciona algo cv"
    }

}
