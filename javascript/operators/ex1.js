//se preço for maior que 100, aplica o desconto de 10%, caso contrário mantem o preço

let preco = 90
let desconto = 0.1
// if (preco >= 100) {
//     console.log(preco * 0.1 + preco)
// } else {
//     console.log(preco)
// }


result = ((preco > 100) && (preco * (0.1 - desconto))) || preco 

// console.log(preco* desconto)
// console.log(1 - desconto)
// console.log(preco * 0.9)

//Status = Média > 7 aprovado; 5-6.9 -> "recuperação; < 5 -> reprovado"
media = 2
let Status = (media>5 && "Aprovado") || (media==5 && "Recuperação") || (media<5 && "Reprovado") || media

console.log(Status)
