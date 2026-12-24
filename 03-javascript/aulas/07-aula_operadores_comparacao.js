/* 
Operadores de Comparação:

Utilização: Sempre que precisarmos comparar valores ou criar condições.

São eles:

=== ➡️ Igualdade estrita
!== ➡️ Diferença estrita
== ➡️ Igualdade
!= ➡️ Diferença
> ➡️ Maior que
< ➡️ Menor que
>= ➡️ Maior ou igual a
<= ➡️ Menor ou igual a

🤔 Observação:
O output de qualquer comparação lógica sempre será um booleano
*/

// Igualdade
console.log(10 == 10);
console.log(10 == '10');
console.log(10 == 2 * 5);
console.log('oi' == 'Oi');

// Diferença
console.log(10 != 10);
console.log(10 != '10');
console.log(10 != 2 * 5);
console.log('oi' != 'Oi');

// Maior que
console.log(10 > 2);
console.log(10 > 30);
console.log(10 > '10');

// Menor que
console.log(10 < 2);
console.log(10 < 30);
console.log(10 < '30');

// Maior ou igual a
console.log(10 >= 10);
console.log(10 >= '10');

// Menor ou igual a
console.log(10 <= 2);
console.log(10 <= 20);

// Igualdade Estrita
console.log(10 === 10);
console.log(10 === '10');

// Diferença Estrita
console.log(10 !== 10);
console.log(10 !== '10');
