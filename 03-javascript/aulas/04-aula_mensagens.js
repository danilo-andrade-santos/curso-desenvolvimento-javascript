const codigoProduto = 'LIMP50';
const quantidadeProduto = 100;
const precoProduto = 3.8;

// Código: LED10, Quantidade: 100 unidades, Preço: R$ 3.80

// 1ª Forma:
console.log(
    'Código:', codigoProduto, 
    ', Quantidade:', quantidadeProduto,
    ', Preço: R$', precoProduto.toFixed(2)
);
console.log();
// 2ª Forma: Concatenação de Strings (+)

// Explicação
const nome = 'ana';
const sobrenome = 'silva';
// nome.sobrenome@senai.com
const email = nome + '.' + sobrenome + '@senai.com';
console.log(email);

console.log('Código: ' + codigoProduto + ', Quantidade: ' +
     quantidadeProduto + ', Preço: R$ ' + precoProduto.toFixed(2));

console.log(typeof(precoProduto.toFixed(2)));
console.log(precoProduto.toFixed(2) + 10);
console.log();
// 3ª Forma: JS Literals

//Exmplicação:
const firstName = 'joao';
const lastName = 'silva';
// joao.silva@senai.com
const employeeEmail = `${firstName}.${lastName}@senai.com`;
console.log(employeeEmail);
console.log();

console.log(
    `Código: ${codigoProduto}, 
    Quantidade: ${quantidadeProduto},
    Preço: R$ ${precoProduto.toFixed(2)}`
);

