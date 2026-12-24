/*
Estruturas Condicionais 

Utilização: Sempre que precisarmos de um 'controle de fluxo' de nosso
código.

Vantagens:
- Maior controle sobre as possibilidades de nosso programa;
- Maior nível de detalhamento de nossos critérios;

Sintaxe:

if (condição) {
    bloco do if
}
*/
// const codigoProduto = '#12';
// const quantidadeProduto = 1500;
// const precoProduto = 4.9;

// if (quantidadeProduto < 1000) {
//     console.log('Quantidade abaixo do mínimo.');
//     console.log(`Comprar ${1000 - quantidadeProduto} unidades de ${codigoProduto}.`);
// }

// console.log('fim');

// if - else

/*
if (condição) {
    bloco do if
} else {
    bloco do else    
}

*/

// const codigoProduto = '#12';
// const quantidadeProduto = 1500;
// const precoProduto = 4.9;

// if (quantidadeProduto < 1000) {
//     console.log('Quantidade abaixo do mínimo.');
//     console.log(`Comprar ${1000 - quantidadeProduto} unidades de ${codigoProduto}.`);
// } else {
//     console.log(`Quantidade ${quantidadeProduto} ok!`);
// }

// console.log('fim');

// if - else if - else

/*
Sintaxe:

if (condição) {
    bloco if
} else if (condição) {
    bloco do else if 1
} else {
    bloco else    
}
*/

// const codigoProduto ='#12';
// const quantidadeProduto = -6000;
// const precoProduto = 4.9;
// // Contexto

// if (quantidadeProduto < 1000 && quantidadeProduto >= 0) {
//   console.log('Quantidade abaixo do mínimo.');
//   console.log(
//     `Comprar ${1000 - quantidadeProduto} unidades de ${codigoProduto}.`
//   );
// } else if (quantidadeProduto >= 1000 && quantidadeProduto < 2500) {
//   console.log(`Quantidade ${quantidadeProduto} ok!`);
// } else if (quantidadeProduto >= 2500 && quantidadeProduto < 5000) {
//   console.log('Quantidade acima do máximo!');
//   console.log(`Vender ${quantidadeProduto - 2500}`);
// } else {
//   console.log('Quantidade inválida.');
// }

// console.log('fim');

// Nested if

/*Sintaxe

if (condição macro) {
  if (condição micro) {
    bloco if
  } else {
    bloco else  
  }
}
*/

// const cadastro = false;
// const plano = 'premium';
// if (cadastro) {
//   if (plano === 'basic') {
//     console.log('Bem-vindo(a)');
//     console.log('🎞️ Você tem acesso a 100 filmes');
//     console.log('📺 Pode usar 2 telas simultaneamente');
//     console.log('🚨 Alguns anúncios');
//   } else if (plano === 'standard') {
//     console.log('Bem-vindo(a)');
//     console.log('🎞️ Você tem acesso a 200 filmes');
//     console.log('📺 Pode usar 4 telas simultaneamente');
//     console.log('🚨 Poucos anúncios');
//   } else if (plano === 'premium') {
//     console.log('Bem-vindo(a)');
//     console.log('🎞️ Você tem acesso a 500 filmes');
//     console.log('📺 Pode usar 5 telas simultaneamente');
//     console.log('🚨 ZERO anúncios');
//   } 
// }

/*
Switch - Case
*/

const diaSemana = 1;

// if (diaSemana === 1){
//   console.log('Domingo');
// }

switch (diaSemana) {
  case 1:
    console.log('Domingo');
    break;
  case 2:
    console.log('Segunda-feira');
    break;
  case 3:
    console.log('Terça-feira');
    break;
  case 4:
    console.log('Quarta-feira');
    break;
  case 5:
    console.log('Quinta-feira');
    break;
  case 6:
    console.log('Sexta-feira');
    break;
  case 7:
    console.log('Sábado');
    break;
} 

const cadastro = true;
const plano = 'premium';

if (cadastro) {
  switch (plano) {
    case 'basic':
      console.log('Bem-vindo(a)');
      console.log('🎞️ Você tem acesso a 100 filmes');
      console.log('📺 Pode usar 2 telas simultaneamente');
      console.log('🚨 Alguns anúncios');
      break;
    case 'standard': 
      console.log('Bem-vindo(a)');
      console.log('🎞️ Você tem acesso a 200 filmes');
      console.log('📺 Pode usar 4 telas simultaneamente');
      console.log('🚨 Poucos anúncios');
      break
    case 'premium':
    console.log('Bem-vindo(a)');
    console.log('🎞️ Você tem acesso a 500 filmes');
    console.log('📺 Pode usar 5 telas simultaneamente');
    console.log('🚨 ZERO anúncios');
    break;
  } 
}

// Operações ternárias

const media = 7;

const statusAluno = media >= 5 ? 'Aprovado' : 'Reprovado';
console.log(`O aluno está: ${statusAluno}`);