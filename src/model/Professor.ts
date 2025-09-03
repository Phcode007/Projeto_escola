import { Pessoa } from "./Pessoa";

export class Professor extends Pessoa {
    private _materia: string
    private _turno: string

    constructor(id: string, nome: string, cpf: number, idade: string, email: string, telefone: number, materia: string, turno: string) {
        super(id, nome, cpf, idade, email, telefone)
        this._materia = materia
        this._turno = turno
    }

    public get materia(): string {
        return this._materia
    }

    public set materia(materia: string) {
        this._materia = materia
    }

    public get turno(): string {
        return this._turno
    }

    public set turno(turno: string) {
        this._turno = turno
    }
}
