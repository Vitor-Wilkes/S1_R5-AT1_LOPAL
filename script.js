let menu = true;
let resposta = 0;

while(menu == true) { //While, repete enquanto a informação entre () for verdadeira
    resposta = Number(prompt("(1) inserir produto\n(2) Listar produtos\n(3) Sair"));
    switch (resposta) {
        case 1:
            alert("Você escolheu adicionar um produto.")
            resposta = 0
            break;
        case 2:
            alert("Você escolheu listar os produtos.")
            resposta = 0
            break;
        case 3:
            alert("Sistema encerrado")
            menu = false
            break;
        default:
            alert("Você não escolheu uma opção válida.")
            break;
    }
}