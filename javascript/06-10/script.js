// function assarPizza() {
//     setTimeout(()=> {
//         console.log("Pizza Pronta!")
//     }, 3000
// )

// }


// console.log("preparando pizza")
// assarPizza()
// console.log("comendo pizza")


//----------- Callback -----------------

// function suco(parameter) {
//     console.log(`Suco com sabor de ${parameter}`)
// }


// suco("ameixa")


// function assarPizza(Callback) {
//     setTimeout(() => {
//         console.log("pixzzzzzar prontas")
//         Callback()
//     }, 3000)
// }

// function comerPizza() {
//     console.log("comendo a pizza")
// }
// console.log("PREPARANDO A PIZZA")
// assarPizza(comerPizza)


// function pedirComida(callback) {
//     setTimeout(() => {
//         console.log("pedido Pronto!")
//         callback()
//     }, 3000)
// }

// function comerComida() {
//     console.log("Comendo a Comida")
// }


// pedirComida(comerComida)


// function pedirComida(callback) {
//     setTimeout(() => {
//         console.log("pedido pronto")
//         callback()
        
//     }, 3000);
// }

// function comerComida() {
//     console.log("comendo a comida")
// }

// pedirComida(comerComida)

// function carteiraDeMoto(callback, var2) {
//     setTimeout(() => {
//         console.log ("pegar a carteira")
//         callback()
//         var2()
//     }, 3000)
// }

// function andarDeMoto(var1) {
//         console.log("pegar A Moto")
//         var1
// }

//     function BateraMoto() {
//             console.log("Bati a moto")
//     }


//     carteiraDeMoto(andarDeMoto, BateraMoto)

    // function verificarResultado(callbacksucesso, callbackerro) {
    //     let result = 1+1
    //     if (result==2) {
    //         callbacksucesso()
    //     }else {
    //         callbackerro()
    //     }
    // } 


    // function sucesso(){
    //     console.log("Uhuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuul Numero 2" )
    // }


    // function erro() {
    //     console.log("oops! o numero não é 2")
    // }

    // verificarResultado(sucesso, erro)

    // const verificarResultado = new Promise((resolve, reject) => {
        
    //     let result = 1+5

    //     if(result==2) {
    //         resolve("Uhuuuuuuuuuul! Número 2")
    //     } else {
    //         reject ("Oops! o número não é 2")
    //     }

    // })

    // verificarResultado  
    //     .then((res) => console.log(res))

    //     .catch((err) => console.log (err)) 


    // const BuscarUsuario = new Promise ((resolve, reject) => {
    //     console.log ("buscando usuario no banco de dados...")

    //     setTimeout(() => {

    //         const encontrado = true

    //         if (encontrado) {
    //             resolve({nome: "nauan", idade: 10})
    //         } else {
    //             reject ("Usuário não encontrado")
    //         }
            
    //     }, 3000);    
    // })

    // BuscarUsuario 
    // .then((res) => console.log(res.nome))

    // .catch((err) => console.log(err))




// https://jsonplaceholder.typicode.com/users