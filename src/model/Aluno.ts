import { Pessoa } from "./Pessoa"; 

export class Aluno extends Pessoa {
    private _matricula: string;
    private _turma: string;

    constructor(id: string, nome: string, cpf: number, idade: string, email: string, telefone:number, matricula: string, turma: string) {
        super(id, nome, cpf, idade, email, telefone);
        this._matricula = matricula;
        this._turma = turma;
    }

    public get matricula(): string {
        return this._matricula;
    }

    public set matricula(value: string) {
        this._matricula = value;
    }   

    public get turma(): string {
        return this._turma;
    }   

    public set turma(value: string) {
        this._turma = value;
    }

    public estudar(): void {
        console.log(`${this.nome} está estudando bonitinho e comportado.`);
    }

    public visualizar(): void {
        super.visualizar();
        console.log(`Matrícula: ${this.matricula}`);
        console.log(`Turma: ${this.turma}`);
    }
}