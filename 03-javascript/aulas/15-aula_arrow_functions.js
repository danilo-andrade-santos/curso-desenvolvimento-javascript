/*
Aula 06/11/2025

Arrow Functions: Também conhecidas como funções anônimas do JavaScript,
essas funções são amplamente utilizadas em todo tipo de projeto;

Características:
- São simples e não precisam ser nomeadas;
- Usadas como callback (usadas dentro de outras funções)
- Usadas para adição de comportamentos nos componentes HTML
- Usadas para criação de componentes React (JSX, TSX)

Sintaxe: 

(...args) => {
    o que a função faz;    
}
*/

// function elevaQuadrado(numero) {
//     const res = numero ** 2;
//     return res;
// }

// Arrow armazenada com variável (nomeada);
const elevaQuadrado = (numero) => {
  const res = numero ** 2;
  return res;
};

console.log(elevaQuadrado(10));

// Arrow com mais parâmetros e apenas retorno
const soma = (a, b) => a + b;
console.log(soma(10, 10));

// Base para cricação de componentes React.js
const titulo = (nome) => {
  return `<h1>${nome}</h1>`;
};
console.log(titulo("teste"));

// Utilizando como callback

const filtraPares = (numeros) => {
  return numeros.filter((n) => {
    return n % 2 == 0;
  });
};

console.log(filtraPares([1, 2, 3, 4, 5, 6]));
