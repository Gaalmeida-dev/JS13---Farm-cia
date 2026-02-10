import { Produto } from "./Produto";

export class Cosmetico extends Produto {

    private _fragrancia: string;  // Tipo da fragrância (ex: "Floral", "Cítrico")

    constructor(
        id: number, 
        nome: string, 
        preco: number, 
        estoque: number = 0,
        fragrancia: string = "Não informada"
    ) {
        super(id, nome, 2, preco, estoque);  // Tipo 2 = Cosmético
        this._fragrancia = fragrancia;
    }

    // Getter
    public get fragrancia(): string {
        return this._fragrancia;
    }

    // Setter
    public set fragrancia(value: string) {
        this._fragrancia = value;
    }

    // Sobrescrevendo visualizar para mostrar info específica do cosmético
    public visualizar(): void {
        super.visualizar();  // Chama o visualizar da classe pai
        console.log(`Fragrância: ${this._fragrancia}`);
        console.log("************************************");
    }
}
