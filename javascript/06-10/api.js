
let id = document.getElementById("id")

let nome = document.getElementById("nome")

let username = document.getElementById("userName")

let email = document.getElementById("email")

let telefone = document.getElementById("telefone")

let rua = document.getElementById("rua")

let cidade = document.getElementById("cidade")

let codigo_postal = document.getElementById("codigo_postal")

let nome_empresa = document.getElementById("nome_empresa")



fetch("https://jsonplaceholder.typicode.com/users")

.then((res) => res.json())

.then((data) => console.log(data[0]))

.catch((err) => console.log(err))

