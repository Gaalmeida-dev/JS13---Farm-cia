import { Colors } from "./src/util/Colors";
import leia from "readline-sync";

// Tipo para representar um Produto da Farmácia
interface Produto {
    codigo: number;
    nome: string;
    preco: number;
    estoque: number;
}

// Vetor de produtos (vai simular o "banco" de dados)
let produtos: Produto[] = [];

// Variável global para código sequencial
let proximoCodigo: number = 1;

export function main() {
    let opcao: number;

    while (true) {
        console.log(Colors.bg.black, Colors.fg.yellow, 
                    "*****************************************************");
        console.log("                                                     ");
        console.log("              FARMÁCIA BEM ESTAR                       ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("           1 - Cadastrar novo item                     ");
        console.log("           2 - Listar todos os itens                   ");
        console.log("           3 - Buscar item por código                  ");
        console.log("           4 - Atualizar dados do item                 ");
        console.log("           5 - Remover item                            ");
        console.log("           6 - Adicionar ao estoque (entrada)          ");
        console.log("           7 - Vender item (saída)                     ");
        console.log("           0 - Sair                                    ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ", Colors.reset);

        console.log("Entre com a opção desejada: ");
        opcao = leia.questionInt("");

        if (opcao === 0) {
            console.log(Colors.fg.greenstrong, "\nFarmácia Bem Estar - O seu bem-estar começa aqui!");
            sobre();
            console.log(Colors.reset, "");
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log(Colors.fg.whitestrong, "\n\nCadastrar novo item\n\n", Colors.reset);
                cadastrarProduto();
                keyPress();
                break;
            case 2:
                console.log(Colors.fg.whitestrong, "\n\nListar todos os itens\n\n", Colors.reset);
                listarProdutos();
                keyPress();
                break;
            case 3:
                console.log(Colors.fg.whitestrong, "\n\nBuscar item por código\n\n", Colors.reset);
                buscarProdutoPorCodigo();
                keyPress();
                break;
            case 4:
                console.log(Colors.fg.whitestrong, "\n\nAtualizar dados do item\n\n", Colors.reset);
                atualizarProduto();
                keyPress();
                break;
            case 5:
                console.log(Colors.fg.whitestrong, "\n\nRemover item\n\n", Colors.reset);
                removerProduto();
                keyPress();
                break;
            case 6:
                console.log(Colors.fg.whitestrong, "\n\nAdicionar ao estoque (entrada)\n\n", Colors.reset);
                adicionarAoEstoque();
                keyPress();
                break;
            case 7:
                console.log(Colors.fg.whitestrong, "\n\nVender item (saída)\n\n", Colors.reset);
                venderProduto();
                keyPress();
                break;
            default:
                console.log(Colors.fg.whitestrong, "\nOpção Inválida!\n", Colors.reset);
                keyPress();
        }
    }
}

/* Função com os dados do desenvolvedor */
function sobre(): void {
    console.log("\n*****************************************************");
    console.log("Projeto Desenvolvido por: ");
    console.log("Rafael Antônio de Queiróz - rafaelproinfo@gmail.com");
    console.log("github.com/rafaelq80");
    console.log("*****************************************************");
}

/* Função de pausa entre as opções do menu */
function keyPress(): void {
    console.log(Colors.reset,"\nPressione enter para continuar...");
    leia.prompt();
}

/* Função para cadastrar um novo produto */
function cadastrarProduto(): void {
    const nome  = leia.question("Nome do produto: ");
    const preco = leia.questionFloat("Preço: ");
    const qtd   = leia.questionInt("Estoque inicial: ");

    const produto: Produto = {
        codigo: proximoCodigo++,
        nome: nome,
        preco: preco,
        estoque: qtd
    };

    produtos.push(produto);
    console.log(Colors.fg.greenstrong, `Produto cadastrado com sucesso! Código: ${produto.codigo}`);
}

/* Função para listar todos os produtos */
function listarProdutos(): void {
    if (produtos.length === 0) {
        console.log("Nenhum produto cadastrado.");
        return;
    }

    console.log("=".repeat(60));
    console.log(`Cod\tNome\t\t\tPreço\t\tEstoque`);
    console.log("=".repeat(60));

    for (const p of produtos) {
        console.log(`${p.codigo}\t${p.nome}\t\t${p.preco.toFixed(2)}\t\t${p.estoque}`);
    }
}

/* Função para buscar produto por código */
function buscarProdutoPorCodigo(): void {
    const codigo = leia.questionInt("Informe o código do produto: ");
    const produto = produtos.find(p => p.codigo === codigo);

    if (produto) {
        console.log(`Código: ${produto.codigo}`);
        console.log(`Nome:   ${produto.nome}`);
        console.log(`Preço:  ${produto.preco.toFixed(2)}`);
        console.log(`Estoque: ${produto.estoque}`);
    } else {
        console.log(Colors.fg.red, "Produto não encontrado!");
    }
}

/* Função para atualizar dados de um produto */
function atualizarProduto(): void {
    const codigo = leia.questionInt("Informe o código do produto: ");
    const produto = produtos.find(p => p.codigo === codigo);

    if (!produto) {
        console.log(Colors.fg.red, "Produto não encontrado!");
        return;
    }

    console.log(`Produto atual: ${produto.nome} (R$ ${produto.preco.toFixed(2)}) - Estoque: ${produto.estoque}`);

    const nome  = leia.question("Novo nome (Enter para manter): ");
    const preco = leia.questionFloat("Novo preço (0 para manter): ");
    const qtd   = leia.questionInt("Nova quantidade em estoque (0 para manter): ");

    if (nome.trim() !== "")          produto.nome   = nome;
    if (preco > 0)                   produto.preco  = preco;
    if (qtd > 0)                     produto.estoque = qtd;

    console.log(Colors.fg.greenstrong, "Produto atualizado com sucesso!");
}

/* Função para remover um produto */
function removerProduto(): void {
    const codigo = leia.questionInt("Informe o código do produto: ");
    const indice = produtos.findIndex(p => p.codigo === codigo);

    if (indice === -1) {
        console.log(Colors.fg.red, "Produto não encontrado!");
        return;
    }

    const produto = produtos[indice];
    const confirmacao = leia.question(`Deseja realmente remover ${produto.nome}? (S/N): `);

    if (confirmacao.toUpperCase() === "S") {
        produtos.splice(indice, 1);
        console.log(Colors.fg.greenstrong, "Produto removido com sucesso!");
    } else {
        console.log("Operação cancelada.");
    }
}

/* Função para adicionar mais unidades ao estoque */
function adicionarAoEstoque(): void {
    const codigo = leia.questionInt("Código do produto: ");
    const produto = produtos.find(p => p.codigo === codigo);

    if (!produto) {
        console.log(Colors.fg.red, "Produto não encontrado!");
        return;
    }

    const quantidade = leia.questionInt(`Adicionar ao estoque de ${produto.nome}: `);
    if (quantidade > 0) {
        produto.estoque += quantidade;
        console.log(Colors.fg.greenstrong, `Estoque atualizado: ${produto.estoque} unidades.`);
    } else {
        console.log("Quantidade inválida.");
    }
}

/* Função para “vender” (tirar do estoque) */
function venderProduto(): void {
    const codigo = leia.questionInt("Código do produto: ");
    const produto = produtos.find(p => p.codigo === codigo);

    if (!produto) {
        console.log(Colors.fg.red, "Produto não encontrado!");
        return;
    }

    const quantidade = leia.questionInt(`Quantas unidades de ${produto.nome} deseja vender? `);

    if (quantidade > produto.estoque) {
        console.log(Colors.fg.red, "Estoque insuficiente!");
    } else if (quantidade > 0) {
        produto.estoque -= quantidade;
        console.log(Colors.fg.greenstrong, 
            `Venda realizada! Estoque atual: ${produto.estoque} unidades.`);
    } else {
        console.log("Quantidade inválida.");
    }
}

// Inicia a aplicação
main();