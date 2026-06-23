// Lógica A: Temperatura (Dev 2)
function convertirTemperatura(tipo, valor) {
    if (tipo === "c-f") return (valor * 9/5) + 32;
    if (tipo === "f-c") return (valor - 32) * 5/9;
    return null;
}

// Lógica B: Distancia y Peso (Dev 3)
function convertirDistanciaPeso(tipo, valor) {
    if (tipo === "m-km") return valor / 1000;
    if (tipo === "g-kg") return valor / 1000;
    return null;
}

// Interfaz de conexión (Dev 1)
document.getElementById("convertBtn").addEventListener("click", () => {
    const valor = parseFloat(document.getElementById("inputValue").value);
    const tipo = document.getElementById("conversionType").value;
    const resultBox = document.getElementById("resultBox");

    if (isNaN(valor)) return;

    let resultado = (["c-f", "f-c"].includes(tipo)) 
        ? convertirTemperatura(tipo, valor) 
        : convertirDistanciaPeso(tipo, valor);

    resultBox.innerText = `Resultado: ${resultado.toFixed(2)}`;
});