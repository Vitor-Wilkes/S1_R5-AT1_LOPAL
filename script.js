let soma = 0;
let contador = 0;
let media;
let num;
do { //Do while, repete a função dele uma vez (obrigatoriamente) e depois repete se a condição for verdadeira
    num = Number(prompt("Digite um número(Digite 0 para encerar):"))
    while(isNaN(num)) {
        alert("Digite números válidos")
    }
    soma += num;
    if(num != 0) {
    contador = contador + 1;
    }
} while(num != 0);

media = soma / contador;

alert(`O total de número digitados foi de ${contador}, a soma foi de ${soma} e a média foi de ${media}`)
