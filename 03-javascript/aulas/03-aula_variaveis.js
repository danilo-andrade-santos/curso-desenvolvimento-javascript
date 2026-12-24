/*
Aula 28/10/2025

Variáveis:

Utilização: Em 99% dos nossos códigos. Variáveis são parte fundamental de quase
qualquer script.

Vantagens:
- Dinamismo ao programa;
- Armazenam dados em tempo de execução;
- Auxiliam no processamento de dados;
- Dão mais controle ao dev;

2 Formas de criação de variáveis com JS:

const => Sempre que quisermos uma variável global, que não altere seu valor no mesmo
escopo;

let => Sempre que preisarmos de um valor realmente variável no mesmo escopo;
*/


// Declaração da variável
const a = 10;
console.log(a, typeof(a));

// a = 11;
// console.log(a);

/*
❌ Regras de Const ❌
Não podemos redeclarar a const em tempo de execução;
Não podemos ter uma let e uma const com o mesmo nome;
*/

let b;
console.log(b, typeof(b));

b = 'oi';
console.log(b, typeof(b));

let c = 'c';

function f(){
    let c = 'c';
}

/*
Let podem ser redeclaradas;
Let não precisam ser inicializadas (como as const);
Let não podem ser declaradas duas vezes no mesmo escopo,
global ou local
*/

/*
🌏 Boas Práticas 🌏

1 - Nome de variável deve indicar claramente a que ela se refere:
ex: nomeProfessor, quantidadeProduto

2 - O padrão para nomes em JS é o camelCase;
ex: nomeProfessor, quantidadeProduto
*/

const codigoProduto = 'LED10';
const quantidadeProduto = 100;
const precoProduto = 3.8;

console.log(codigoProduto);
console.log(quantidadeProduto);
console.log(precoProduto);

// Código: LED10, Quantidade: 100 unidades, Preço: R$ 3.80