import { Pessoa } from "../model/Pessoa";
import { Aluno } from "../model/Aluno";
import { Professor } from "../model/Professor";

export interface PessoaRepository {
    salvar(pessoa: Pessoa): void;
    listar(): Pessoa[];
    buscarPorId(id: number): Pessoa | undefined;
    atualizar(id: number, pessoaAtualizada: Partial<Pessoa>): void;
    deletar(id: number): void;
}