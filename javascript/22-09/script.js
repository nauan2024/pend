// console.log(document.getElementById("P1"))
// console.log(document.getElementById("P2"))
// console.log(document.getElementById("P3"))

// let paragrafo = document.getElementById("P1")

// console.log(paragrafo)
// let titulo2 = document.getElementsByClassName("box")

// console.log(titulo2[0])

let titulo = document.getElementById("Titulo")
let paragrafo = document.getElementsByClassName("paragrafo")

titulo.innerText = "Troquei"

paragrafo[0].innerText="Troquei tbm"

paragrafo[1].innerText = "opa"

titulo.style.color = "red"
titulo.style.alignSelf ="center"
titulo.style.justifySelf ="center"


titulo.style.backgroundColor = "aqua"
titulo.style.fontSize ="100px"


let mensagem = document.getElementById("mensagem")

mensagem.style.border = "solid 2px black"
mensagem.style.color = "red"
mensagem.style.backgroundColor = "aqua"


let aviso = document.getElementById("aviso")
// aviso.classList.add("vermelho")

// aviso.classList.remove("vermelho")

aviso.classList.toggle("vermelho")