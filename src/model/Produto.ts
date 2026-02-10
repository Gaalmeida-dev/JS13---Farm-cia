export abstract class Produto {
    private _id: number;
    private _nome: string;
    private _tipo: number;      // 1=Medicamento, 2=Cosmético, 3=Higiene
    private _preco: number;
    private _estoque: number;

    constructor(id: number, nome: string, tipo: number, preco: number, estoque: number = 0) {
        this._id = id;
        this._nome = nome;
        this._tipo = tipo;
        this._preco = preco;
        this._estoque = estoque;
    }

    // Getters
    public get id(): number {
        return this._id;
    }

    public get nome(): string {
        return this._nome;
    }

    public get tipo(): number {
        return this._tipo;
    }

    public get preco(): number {
        return this._preco;
    }

    public get estoque(): number {
        return this._estoque;
    }

    // Setters
    public set id(value: number) {
        this._id = value;
    }

    public set nome(value: string) {
        this._nome = value;
    }

    public set tipo(value: number) {
        this._tipo = value;
    }

    public set preco(value: number) {
        this._preco = value;
    }

    public set estoque(value: number) {
        this._estoque = value;
    }

    // Método visualizar adaptado para FARMÁCIA
    public visualizar(): void {
        let tipo: string;

        switch (this._tipo) {
            case 1:
                tipo = "Medicamento";
                break;
            case 2:
                tipo = "Cosmético";
                break;
            case 3:
                tipo = "Higiene";
                break;
            default:
                tipo = "Tipo Inválido";
        }

        console.log("\n************************************");
        console.log("        DADOS DO PRODUTO           ");
        console.log("************************************");
        console.log(`ID: ${this._id}`);
        console.log(`Nome: ${this._nome}`);
        console.log(`Tipo: ${tipo}`);
        console.log(`Preço: R$ ${this._preco.toFixed(2)}`);
        console.log(`Estoque: ${this._estoque} unidades`);
        console.log("************************************");
    }
}