// Lógica A: Temperatura (Dev 2)
function convertirTemperatura(tipo, valor) {
    if (tipo === "c-f") return (valor * 9/5) + 32;
    if (tipo === "f-c") return (valor - 32) * 5/9;
    return null;
}