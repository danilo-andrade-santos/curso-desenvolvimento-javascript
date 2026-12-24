// Exercício 1
const a = 12;
const b = 12;

if (a > b) {
    console.log(`A: ${a} é maior que B: ${b}`);
} else if (a === b) {
    console.log(`A é igual a B => ${a}`);
} else {
    console.log(`B: ${b} é maior que A: ${a}`);
}

// Exercício 2

const valor = 0;

if (valor > 0) {
    console.log(`O valor ${valor} é maior que zero`);
} else if (valor === 0) {
    console.log('O valor é zero');
} else {
    console.log(`O valor ${valor} é menor que zero`);
}
console.log();
// Exercício 3

const n1 = 100;
const n2 = 5;

const media = (n1 + n2) / 2;

console.log(`Sua média é de: ${media.toFixed(2)}`)

if (media === 10) {
    console.log('Aprovado com distinção');
} else if (media < 10 && media >= 7) {
    console.log('Aprovado');
} else if (media < 7 && media >= 0){
    console.log('Reprovado');
} else {
    console.log('Notas inválidas');
}