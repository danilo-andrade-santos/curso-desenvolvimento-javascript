//EXERCICIO 1
const n = 5;

for (let i = 0; i <= 10; i++) {
    console.log(`${n} X ${i} = ${n*i}`);
}

const despesas = [12.3, 13, 25, 90, 100];

// EXERCICIO 2
// let soma = 0;

// console.log();

// for (j of despesas) {
//     soma = soma + j
// };

// console.log(`Soma de Todas as Despesas: ${soma}`);

let somador = 0;
const limite = despesas.length;

console.log();

for (let b = 0; b < limite; b++) {
    somador = somador + despesas[b];
    console.log(`Valor da ${b}ª Compra: R$${despesas[b]}`);
}

console.log();

console.log(`Foram realizadas ${limite} compras, no total de R$${somador}`);