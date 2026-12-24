const texto = ' dEsEnVoLvImEnTo CoM JaVaScRiPt ';

// Atributos de String
console.log(texto.length);


// Métodos de Strings

// Métodos de formatação
console.log(texto.toLocaleUpperCase());
console.log(texto.toLocaleLowerCase());
console.log(texto.trim());
console.log(texto.trim().toLocaleUpperCase());
console.log(texto.repeat(2));
console.log(texto.replace('CoM', 'em'));
console.log(texto.replaceAll('E', 'TESTE'));
console.log();

// Métodos para validação de strings
const codigoProduto = 'ELT10';
console.log('O produto em questão é do departtamento dos elétricos:',
codigoProduto.startsWith('ELT'));

const email = 'joao.silva@senai.com'
console.log(`João trabalha no senai: ${email.endsWith('@senai.com')}`);


console.log("email:", email.includes('@'));

console.log();
console.log();
console.log();


/* 
Strings são iteráveis e são indexadas em zero (0), portanto temos 2 propriedades:
- Índice;
- Slicing;
*/

const minhaString = 'Desenvolvimento com JavaScript';

// Índice
console.log("minhaString:", minhaString[0]);
console.log("minhaString:", minhaString[minhaString.length - 1]);
console.log("minhaString:", minhaString[10]);
console.log("minhaString:", minhaString[30]);
// console.log("minhaString:", minhaString[0]);

//Slicing
console.log("minhaString:", minhaString.slice(0, 5));
console.log("minhaString:", minhaString.slice(5, 10));


