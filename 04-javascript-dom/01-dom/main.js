//Alterando conteúdo de texto

const pTexto = document.getElementById('texto');
pTexto.textContent = 'Alterado usando DOM';

// Alterando HTML interno
const pHtml = document.getElementById('html');
pHtml.innerHTML = 'Texto <strong>destacado</strong>' ;

// Alterar o estilo
const pEstilo = document.querySelector('p.estilo');
pEstilo.style.fontSize = '32px';
pEstilo.style.color = 'rgb(100, 200, 200)';
pEstilo.style.textAlign = 'center';

const pList = document.querySelectorAll('p');

pList.forEach(p => {
    p.style.fontStyle = 'italic';
    p.style.fontFamily = 'Arial';   
})

