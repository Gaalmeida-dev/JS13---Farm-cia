import { Produto } from "./Produto";  // Corrigido o caminho

export class Medicamento extends Produto {  // Corrigido "Prduto" → "Produto"

    private _generico: boolean;  // boolean (Sim/Não) é mais lógico para genérico

    constructor(
        id: number, 
        nome: string, 
        preco: number, 
        estoque: number = 0,
        generico: boolean = false  // Adicionei os parâmetros corretos
    ) {
        super(id, nome, 1, preco, estoque);  // Tipo 1 = Medicamento (herdado)
        this._generico = generico;
    }

    // Getter
    public get generico(): boolean {
        return this._generico;
    }

    // Setter
    public set generico(value: boolean) {
        this._generico = value;
    }

    // Sobrescrevendo visualizar para mostrar info específica do medicamento
    public visualizar(): void {
        super.visualizar();  // Chama o visualizar da classe pai
        console.log(`Genérico: ${this._generico ? "SIM" : "NÃO"}`);
        console.log("************************************");
    }
}
