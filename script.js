let menu = `Menu - Lista de Compras
1 - Inserir 
2 - Ver lista
3 - Atualizar
4 - Remover
5 - Sair`;

let respostaMenu = "";
let produtos = [];

while (respostaMenu !== "5") {
    respostaMenu = prompt(menu);

    if (respostaMenu === "1") {
        let novoItem = prompt("Qual produto gostaria de adicionar a sua lista de compras?");
        produtos.push(novoItem);
        console.log(`O produto "${novoItem}" foi inserido com sucesso!`, "201");

    } else if (respostaMenu === "2") {
        if (produtos.length === 0) {
            alert("Lista vazia");
        } else {
            console.log("Lista de compras:");
            for (let i = 0; i < produtos.length; i++) {
                console.log(`${i} - ${produtos[i]}`);
            }
            console.log("Produtos listados com sucesso.", "200");
        }

    } else if (respostaMenu === "3") {
        if (produtos.length === 0) {
            alert("Lista vazia");
            continue;
        }

        let indice = prompt("Digite o índice do produto que deseja atualizar:");
        indice = parseInt(indice);

        if (isNaN(indice) || indice < 0 || indice >= produtos.length) {
            alert("Índice inválido");
            continue;
        }

        let novoDado = prompt("Digite o novo nome do produto:");
        produtos.splice(indice, 1, novoDado);
        console.log(`Produto atualizado com sucesso para "${novoDado}"`, "200");

    } else if (respostaMenu === "4") {
        if (produtos.length === 0) {
            alert("Lista vazia");
            continue;
        }

        let indice = prompt("Digite o índice do produto que deseja remover:");
        indice = parseInt(indice);

        if (isNaN(indice) || indice < 0 || indice >= produtos.length) {
            alert("Índice inválido");
            continue;
        }

        let removido = produtos.splice(indice, 1);
        console.log(`Produto "${removido}" removido com sucesso.`, "200");

    } else if (respostaMenu === "5") {
        alert("Saindo do sistema...");
        break;

    } else {
        alert("Opção inválida. Tente novamente.");
    }
}