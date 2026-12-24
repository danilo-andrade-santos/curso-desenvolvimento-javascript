// Exercício 1

// function filtraPares(numeros) {
//     let pares = [];

//     for (let i = 0 ; i < numeros.length ; i++) {
//         if (numeros[i] % 2 === 0) {
//             pares.push(n)
//         }
//     }
//     return pares
// }

console.log(filtraPares([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));

// function filtraPares(numeros) {
//     let pares = [];

//     for (n of numeros) {
//         if (n % 2 === 0) {
//             pares.push(n);
//         }
//     }
//     return pares
// }

console.log(filtraPares([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));

function filtraPares(numeros) {
    return numeros.filter((value) => value % 2 === 0 && value >= 5);
}
console.log(filtraPares([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));

// Exercício 2

function decompoeNumero(numero) {
    if (numero > 99) {
        return `${Math.floor(numero / 100)} centenas - ${Math.floor(numero % 100 / 10)} dezenas - ${numero % 100 % 10} unidades`
    } else if (numero > 9) {
        return `${Math.floor(numero % 100 / 10)} dezenas - ${numero % 100 % 10} unidades`;
    } else if (numero < 10) {
        return `${numero % 100 % 10} unidades`;
    }
}

console.log(decompoeNumero(189));
console.log(decompoeNumero(326));
console.log(decompoeNumero(57));
console.log(decompoeNumero(6));

const num = 234;
const teste = num.toString();
console.log(...teste[0], ...teste[1], ...teste[2]);