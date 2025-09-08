function calcularPrecoFinal(nomeCliente, valorCompra) {
    if (valorCompra<=500 && valorCompra>0) {

        console.log(`cliente ${nomeCliente} fez uma compra que superou seu limite do cartão de crédito, pela bagatela ${valorCompra}, 
        todavia, o valor foi com desconto de 5% portanto o valor total é: ${valorCompra * 0.95}`) 

    } else if (valorCompra>500 && valorCompra<1000) {
        console.log(`cliente ${nomeCliente} fez uma compra que superou seu limite do cartão de crédito, pela bagatela ${valorCompra}, 
        todavia, o valor foi com desconto de 10% portanto o valor total é: ${valorCompra * 0.90}`) 
    } else if (valorCompra>=1000){
        //o codigo poderia acabar só com um else mas vou colocar um else if para evitar valores negativos
        console.log(`cliente ${nomeCliente} fez uma compra que superou seu limite do cartão de crédito, pela bagatela ${valorCompra}, 
        todavia, o valor foi com desconto de 15% portanto o valor total é: ${valorCompra * 0.85}`) 
    } else {
        console.log(`valor inválido`)
    }
}
calcularPrecoFinal("Oswaldo", -500)