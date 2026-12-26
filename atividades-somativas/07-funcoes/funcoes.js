// EXERCICIO 1

function numerosPares(array) {
    const pares = [];
    for (numero of array){
        if (numero % 2 === 0){
            pares.push(numero);
        }
    }
    return pares;
}

const exemplo = [5, 7, 9, 10, 4, 77, 34];
const resultado = numerosPares(exemplo);

console.log(resultado);

console.log();
console.log();

//EXERCICIO 2

function classes(numero) {
    const primeira = numero % 10;
    const segunda = ((numero % 100) - primeira);
    const terceira = ((numero - primeira - segunda));
    return `o Numero Possui: ${terceira/100} Centenas, ${segunda/10} Dezenas e ${primeira} Unidades`
}

console.log(classes(762));
