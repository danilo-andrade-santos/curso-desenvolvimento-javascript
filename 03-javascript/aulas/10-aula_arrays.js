/*
Arrays: São como uma coleção de dados do JavaScript, como se fosse lista de valores;

Caractarísticas:

- São iteráveis;
- São indexadas em zero;
- Podem ser heterogêneas;
- Representação: [item1, item2, ..., itemN];
- Ajudam a armazenar/processar várias informações;

*/

// Representação e podem ser heterogêneos
const arr = [1, 2.4, 'oi', true];
console.log(arr);
console.log(typeof(arr));

// São iteráveis
arr.forEach(value => console.log(value));
[1, 2, 3].forEach(value => console.log(2 * value));


const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// São indexadas em zero

// Índice
console.log(`O primeiro elemento do array sempre está na posição zero: ${numeros[0]}`);
console.log(numeros[1]);
console.log(numeros[3]);
console.log(numeros[6]);
console.log(numeros[8]);

// Slicing

console.log(numeros.slice(1, 5));

// Métodos de arrays
const frutas = ['maracujá', 'acerola', 'limão', 'melancia'];


// Adicionando itens a um array
frutas.push('morango');
console.log(frutas);

frutas.splice(1, 1, 'teste', 'teste2');
console.log(frutas);

// Removendo itens de uma lista
const ultimaFruta = frutas.pop();
console.log(ultimaFruta);
console.log(frutas);

// Encontrar a posição de um item
console.log(frutas.indexOf('limão'));

// Para transformar um array em uma string
console.log(frutas.join(' ➡️ '));

// Métodos iterativos

//const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9];
numeros.forEach((value, index, array) => {
    console.log(`${value} está na posição ${index} do array ${array}`);
})

numeros.forEach(i => console.log(i ** 2));

numeros.forEach(numero => {
    console.log(numero % 2 === 0 ? `${numero} é par`:`${numero} é ímpar`);
})

console.log(numeros.filter(n => n >= 5));

console.log(numeros.filter(function (n) {
    return n >= 5;
}));

function maiorCinco(n) {
    return n >= 5;
}

console.log(numeros.filter(n => maiorCinco(n)));

console.log(numeros.reduce((acumulador, valorAtual) => {
    console.log(`Acumulador: ${acumulador}`);
    console.log(`Valor atual: ${valorAtual}`);
    return acumulador += valorAtual;
}));


