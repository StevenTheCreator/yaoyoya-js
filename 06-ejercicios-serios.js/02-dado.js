
function rollDice() {
  const numOfDice = parseInt(document.getElementById("numOfDice").value);
  const diceResult = document.getElementById("diceResult");
  const diceImages = document.getElementById("diceImages");

  // Limpiar resultados anteriores
  diceResult.textContent = "";
  diceImages.innerHTML = "";

  if (isNaN(numOfDice) || numOfDice < 1) {
    diceResult.textContent = "Por favor, ingresa un número válido.";
    return;
  }

  const valores = [];
  const imagenes = [];

  for (let i = 0; i < numOfDice; i++) {
    const valor = Math.floor(Math.random() * 6) + 1;
    valores.push(valor);
    imagenes.push(`<img src="imagene/${valor}.png" alt="Dado ${valor}" width="60">`);
  }

  diceResult.textContent = `Resultados: ${valores.join(', ')}`;
  diceImages.innerHTML = imagenes.join('');
}
