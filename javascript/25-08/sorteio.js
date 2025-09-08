let valor = Number(prompt("QUAL SEU NÚMERO DA SORTE:"));

let resultado;

if (valor === 100) {
    resultado = valor % 10 + valor;
    alert(resultado);
} else if (valor > 100) {
    resultado = valor + Math.random();
    alert(resultado);
} else {
    resultado = valor % 20 + valor;
    alert(resultado);
}
