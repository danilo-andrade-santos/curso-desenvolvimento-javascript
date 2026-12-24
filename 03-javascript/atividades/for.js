// Exercício 1

const numero = 3;

for (let i = 1 ; i < 11 ; i++) {
    console.log(`${numero} X ${i} = ${numero * i}`);
}

//Exercício 2

// Solução 1
let totalCompras = 0;

const compras = [10, 10, 10, 25, 10, 10];

for (let i = 0 ; i < compras.length ; i++) {
    console.log(`Valor da despesa ${i+1}: R$ ${compras[i].toFixed(2)}`);
    totalCompras += compras[i];
}

console.log(`Total das compras: R$ ${totalCompras.toFixed(2)}`);

// Solução Alternativa
totalCompras = compras.reduce((prev, atual) => prev + atual);
console.log(`Total das compras: R$ ${totalCompras.toFixed(2)}`);
