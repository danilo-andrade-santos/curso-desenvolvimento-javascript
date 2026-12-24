// 04/11/2025

/**
Loop For

Utilização: Criação de repetições contadas, ou seja, quando sabemos ou temos como saber
quantas vezes um dado bloco de código dece ser executado;

Vantagens:
- Automatizar processos simples;
- Redução na quantidade de código;
- Auxilia no processamento de dados/informações;

Sintaxe:

for (inicializar variável; condição ; incremento) {
    bloco do for
}
*/

for (let i = 0; i < 10; i++) {
    console.log(i);
}

console.log('fim do for');

// Exemplo FizzBuzz

for (let n = 0; n < 50; n++) {
    if (n % 3 === 0 && n % 5 === 0) {
        console.log(`${n} FizzBuzz`);
    } else if (n % 5 === 0) {
        console.log(`${n} Buzz`);
    } else if (n % 3 === 0) {
        console.log(`${n} Fizz`);
    }
}

const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9];

/*
Em JS, temos um for específico para Arrays, o for/of

Sintaxe:

for (i of array){
    bloco do for/of
}
*/

for (n of numeros) {
    console.log(n ** 2);
}

