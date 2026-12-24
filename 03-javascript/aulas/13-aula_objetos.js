/*
Aula 05/11/2025

Objetos JavaScript

Utilização: Sempre que precisarmos de uma coleção de dados do tipo
chave:valor.

Vantagens:
- Recuperação de dados pela chave;
- Isolamento de Propriedades e métodos no objeto;
- Compatibilidade com JSON;

Sintaxe:

const objeto = {
    chave1: valor1,
    chave2: valor2,
    ... ,
    chaveN: valor N
}
*/

const aluno = {
    // Propriedades
    nome: 'João',
    sobrenome: 'Silva',
    idade: 30,
    email: 'joao.silva@senai.com',

    // Métodos
    apresentar: function () {
        return `Oi eu sou ${this.nome}, tenho ${this.idade} anos de idade`;
    },
}

console.log(typeof(aluno));
console.log(aluno.nome);
console.log(aluno.sobrenome);
console.log(aluno.idade);
console.log(aluno.email);
console.log(aluno.apresentar());

aluno.nome = 'teste'

console.log(aluno.nome);
console.log(aluno.apresentar());

for (prop in aluno) {
    console.log(prop);
}

class AlunoSenai {

    constructor (nome, idade) {
       this.nome = nome;
       this.idade = idade;
    }
}

const aluno1 = new AlunoSenai('oi', 10);
const aluno2 = new AlunoSenai('oi2', 10);

console.log(aluno1.nome);