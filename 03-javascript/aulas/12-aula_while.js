// 04/11/2025

/**
 * Loops While 🔄️
 * 
 * Utilização: Sempre que precisarmos repetir uma estrutura baseado em uma condição,
 * ou seja, enquanto uma dada condição for verdadeira, o bloco deve ser executado.
 * 
 * Exemplo: Enquanto o usuário não informar uma senha que contenha
 * todos os tipos de caracteres desejados, continuamos invalidando a mesma.
 * 
 * Sintaxe:
 * 
 * while (condição) {
 *  bloco do while 
 * }
 * 
 * ⚠️ Cuidado com os loops infinitos
 * 
 */

let i = 0;

while (i < 10) {
    console.log(i);
    i++;
} 

console.log('final do while')

// Exemplo Login

// Para navegador

// let tentativas = 0;

// while (tentativas < 3) {
//     const user = prompt('User:');

//     if (user === 'admin') {
//         const password = prompt('Password:');

//         if (password === 'admin') {
//             alert('Bem-vindo(a)!');
//             break;
//         } else {
//             alert('Senha incorreta');
//             tentativas += 1;
//             continue;
//         }
//     } else {
//         alert('Usuário incorreto');
//         continue;
//     }
// }

// if (tentativas === 3) {
//     alert('Tentou demais!')
// }

console.log()

