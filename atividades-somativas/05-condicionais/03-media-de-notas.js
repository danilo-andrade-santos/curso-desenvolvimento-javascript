const n1 = parseInt(prompt('defina a primeira nota: '));
const n2 = parseInt(prompt('defina a segunda nota: '));

const media = (n1 + n2)/2;
console.log(media);
if (media === 10) {
    alert('aprovado com distinção!');
} else if ((media >= 7) && (media <=10)) {
    alert('reprovado!');
} else if ((media < 7) && (media >=0)) {
    alert('Reprovado');
} else {
    alert('Valores inseridos invalidos');
}