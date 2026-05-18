let mensagem = "";
let soma = 0;

for (let i = 1; i <= 10; i++) { //O for cria uma variável i sendo igual a 1, repete enquanto i for menor ou igual a 10, e ele incrementa 1 toda vez que repete
    soma = soma + i
    mensagem = mensagem + (`${soma - i} + ${i} = ${soma}; `)
}

alert(mensagem);