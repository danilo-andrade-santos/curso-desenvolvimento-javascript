/*
Aula 05/11/2025

Funções 🛠️:

Utilização: Sempre que quisermos criar uma 'ferramenta' a qual poderemos reutilizar
ao longo do programa.

Vantagens:
- Reutilização de Código;
- Modularização do programa;
- Abstração;
- Maior organização da aplicação;

Sintaxe:
function nomeFuncao() {
    o que a função faz;
    }
    */
   
// Funções que realizam
// Declaração da função
function primeiraFuncao() {
  console.log("Primeira função");
}

// Executar, preciso chamar a função (function call)
primeiraFuncao();


function soma() {
    console.log(10 + 10);
}

soma();

// Funções com parâmetros
function apresentar(nome) {
    console.log(`Oi, eu sou ${nome}`);
}

apresentar('João');
apresentar('Ana');
apresentar('Daniel');
apresentar('Maria');

function soma(a, b) {
    console.log(a);
    console.log(b);
    console.log(a + b);
}

soma(10, 20);
soma(10, 30);
soma(10);

function somaVarios(...args) {
    console.log(args.reduce((prev, current) => {
        return prev + current
    }));
}

somaVarios(1, 2, 3, 4, 5);

function soma(a, b) {
    const soma = a + b
    return soma;
}

const res = soma(10, 20);
console.log(res);
console.log(res * 2);

// Exemplo Gerador Email
// Parâmetros com valor padrão
function geraEmail(nome, sobrenome, dominio='senai.com') {
    return `${nome}.${sobrenome}@${dominio}`;
}

console.log(geraEmail('joao', 'silva'));
console.log(geraEmail('ana', 'oliveira', 'senac.com'));
console.log(geraEmail('daniel', 'mendonça'));
console.log(geraEmail('maria', 'albuquerque', 'sesi.com'));

const teste = toString(10);

console.log(typeof(teste));