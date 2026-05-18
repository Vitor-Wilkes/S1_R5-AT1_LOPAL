let num = Number(prompt("Digite um número:"));
let mensagem = "";
 while(isNaN(num)) {
    alert("Você não digitou um numero válido")
 }
 let mul;
 for(i = 1; i <= 10; i++) {
    mul = num * i
    mensagem += (`${num} x ${i} = ${mul} \n`)
 }
 alert(mensagem);
