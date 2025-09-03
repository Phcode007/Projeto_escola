export abstract class Pessoa{

    private _nome: string;
    private _cpf: string;
    private _idade: number;
    private _email: string;
    private _telefone: string;
    private _id: number;

    constructor(nome: string, cpf: string, idade: number, email: string, telefone: string, id: number){
        this._nome = nome;
        this._cpf = cpf;
        this._idade = idade;
        this._email = email;
        this._telefone = telefone;
        this._id = id;
    }

    public get nome(): string {
        return this._nome;
    }

    public set nome(value: string) {
        this._nome = value;
    }

    public get cpf(): string {
        return this._cpf;
    }

    public set cpf(value: string) {
        this._cpf = value;
    }

    public get idade(): number {
        return this._idade;
    }

    public set idade(value: number) {
        this._idade = value;
    }
    
    public get email(): string {
        return this._email;
    }

    public set email(value: string) {
        this._email = value;
    }

    public get telefone(): string {
        return this._telefone;
    }

    public set telefone(value: string) {
        this._telefone = value;
    }

    public get id(): number {
        return this._id;
    }   

    public set id(value: number) {
        this._id = value;
    }

    public entrar(): void {
        console.log(`Entrada liberada para: ${this._nome}`  );
    }

    public falar(): void {
        console.log(this._nome +`Falou pouco mas, falou bonito!`);
    }

    public visualizar() : void {
    console.log('\n***********************************************');
    console.log('Dados da Pessoa:');
    console.log('***********************************************');
    console.log(`ID: ${this._id}`);
    console.log(`Nome: ${this._nome}`);
    console.log(`Telefone: ${this._telefone}`);
    console.log(`CPF: não pode mostrar`);
    console.log(`Idade: ${this._idade}`);
    console.log(`Email: ${this._email}`);
  }
}