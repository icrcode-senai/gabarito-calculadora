// Função para capturar e validar os valores de entrada
function obterValores() {
    let valor1 = document.getElementById("numero1").value;
    let valor2 = document.getElementById("numero2").value;

    // Validar se os campos estão vazios
    if (valor1 === "" || valor2 === "") {
        alert("Por favor, preencha os dois campos com números!");
        return null;
    }

    // Converter para número
    let n1 = parseFloat(valor1);
    let n2 = parseFloat(valor2);

    // Validar se os valores são números válidos
    if (isNaN(n1) || isNaN(n2)) {
        alert("Por favor, insira apenas números válidos!");
        return null;
    }

    return { n1, n2 };
}

// Função para exibir o resultado
function exibirResultado(resultado) {
    let elementoResultado = document.getElementById("resultado");

    // Verificar se o resultado é um número inteiro ou decimal
    if (Number.isInteger(resultado)) {
        elementoResultado.textContent = resultado;
    } else {
        // Arredondar para 2 casas decimais
        elementoResultado.textContent = resultado.toFixed(2);
    }
}

// Função para realizar soma
function somar() {
    let valores = obterValores();

    if (valores === null) {
        return;
    }

    let resultado = valores.n1 + valores.n2;
    exibirResultado(resultado);
}

// Função para realizar subtração
function subtrair() {
    let valores = obterValores();

    if (valores === null) {
        return;
    }

    let resultado = valores.n1 - valores.n2;
    exibirResultado(resultado);
}

// Função para realizar multiplicação
function multiplicar() {
    let valores = obterValores();

    if (valores === null) {
        return;
    }

    let resultado = valores.n1 * valores.n2;
    exibirResultado(resultado);
}

// Função para realizar divisão
function dividir() {
    let valores = obterValores();

    if (valores === null) {
        return;
    }

    // Validar divisão por zero
    if (valores.n2 === 0) {
        alert("Não é possível dividir por zero!");
        return;
    }

    let resultado = valores.n1 / valores.n2;
    exibirResultado(resultado);
}

// Função para limpar os campos
function limpar() {
    document.getElementById("numero1").value = "";
    document.getElementById("numero2").value = "";
    document.getElementById("resultado").textContent = "0";
    document.getElementById("numero1").focus();
}

// Permitir calcular pressionando Enter
document.addEventListener("DOMContentLoaded", function () {
    let inputs = document.querySelectorAll("input");

    inputs.forEach(input => {
        input.addEventListener("keypress", function (event) {
            if (event.key === "Enter") {
                somar(); // Realiza a soma por padrão ao pressionar Enter
            }
        });
    });
});
