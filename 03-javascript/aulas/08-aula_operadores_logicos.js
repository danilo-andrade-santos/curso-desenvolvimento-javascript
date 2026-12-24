/*
Operadores Lógicos:
Tem origem na Matemática Booleana, que por sua vez deu origem aos Sistemas Digitais

Utilização: Esses operadores nos ajudam a compor expressões lógicas e, 
consequentemente tornam nossos códigos mais inteligentes; 

São eles:
&& ➡️ AND (E);
|| ➡️ OR(OU);
! ➡️ NOT (Negação);
*/

// Operador && (AND)
console.log(false && false);
console.log(false && true);
console.log(true && false);
console.log(true && true);
console.log();

console.log(10 === 10 && 'arroz' === 'feijão');


// Exemplo prático
const username = 'admin';
const password = 'adm';

const auth = username === 'admin' && password === 'admin';
console.log(`Usuário foi autenticado: ${auth}`);
console.log();

// Operador OR ||
console.log(false || false);
console.log(false || true);
console.log(true || false);
console.log(true || true);
console.log();

console.log(10 === 10 || '10' === 10);

// Exemplo Prático
const mediaFinal = 4;
const frequencia = .75;

const reprovaAluno = mediaFinal < 5 || frequencia < .75;
console.log(`Aluno reprovou: ${reprovaAluno}`);
console.log();

// not !

console.log(!true);
console.log(!false);

console.log(10 === 10 && !('oi' === 'tchau'));
console.log();

// Exemplo prático

const user = 'adm';
const senha = 'admin';

const negarAcesso = !(user === 'admin') || !(senha === 'admin');
console.log(`O acesso foi negado: ${negarAcesso}`);

