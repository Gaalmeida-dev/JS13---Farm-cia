import { Produto } from "../model/Produto"; 

export interface ProdutoRepository{

    // Métodos do CRUD (Create, Read, Update, Delete)
    procurarPorId(id: number): void;
    listarTodos(): void;
    cadastrar(produto: Produto): void;
    atualizar(produto: Produto): void;
    deletar(id: number): void;
    procurarPorNome(nome: string): void;

    // Métodos de Farmácia (estoque)
    adicionarEstoque(id: number, quantidade: number): void;
    retirarEstoque(id: number, quantidade: number): void;  // Venda
}
