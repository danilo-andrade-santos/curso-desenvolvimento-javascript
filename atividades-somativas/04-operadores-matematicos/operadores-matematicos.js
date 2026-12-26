const raio = 5;
const graus = 5;
const nota1 = 9;
const nota2 = 10;
const nota3 = 8;
const nota4 = 8.5;
const nome = 'Alex';

console.log();
console.log(
    `Resultados para o Raio: ${raio}

Diâmetro: ${raio * 2}
Perímetro: ${2 * Math.PI * raio}
Área: ${Math.PI * raio ** 2}`);
console.log();

console.log(
    `Resultados em ºF e K: ${graus}ºC

ºF:${graus * 1.8 + 32}
K:${graus + 273.15}`);
console.log();

console.log(
    `Notas de ${nome}: ${nota1}, ${nota2}, ${nota3}, ${nota4}.
Média das Notas de ${nome}: ${(nota1+nota2+nota3+nota4)/4}
    `);
