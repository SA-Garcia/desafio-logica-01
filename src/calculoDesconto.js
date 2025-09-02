//Função de cálculo no qual a pessoa tenha que informar o valor da compra e o
//desconto, e retornar o valor final da compra.

function extrairValorDesconto (valorCompra, valorDesconto) {
//(valorCompra - (valorCompra * valorDesconto)/100); - cálculo numa única função
    const resultado = (valorCompra * valorDesconto)/100;
    return resultado;
}

function calcularNovoValorComDesconto (valorCompra, valorDesconto) {

    const resultadoDesconto = extrairValorDesconto (valorCompra, valorDesconto);

    const novoValorComDesconto = valorCompra - resultadoDesconto;

    return novoValorComDesconto;
}

module.exports = {
    calcularNovoValorComDesconto
}