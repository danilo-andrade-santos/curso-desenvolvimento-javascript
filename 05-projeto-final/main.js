// Criando uma variável para o form
const form = document.querySelector('form.form');

// Criando uma variável para a lista de novas tasks
const newTaskList = document.querySelector('.new.task-list');

// Adicionando um eventListener para a criação de tasks
form.addEventListener('submit', (event) => {
    event.preventDefault();

    // Resolvendo o problema de tasks vazias
    if (form.task.value.trim() === '') {
        alert('Não podemos adicionar tasks sem conteúdo.')
        return ;
    }

    // Criando um li para ser a task
    const task = document.createElement('li');
    // Adicionando o conteúdo do input ao li
    task.textContent = form.task.value;

    // Criando o checkbox
    const check = document.createElement('input');
    // Alterando o tipo para checkbox
    check.type = 'checkbox';
    // Adicionando um eventLIstener ao check
    check.addEventListener('change', handleCheck);

    // Criando uma div buttons
    const buttons = document.createElement('div');
    buttons.classList.add('buttons');

    // criando botão para exclude
    const excludeButton = document.createElement('button');

    excludeButton.addEventListener('click', handleExclude);

    excludeButton.classList.add('exclude');
    const excludeIcon = document.createElement('img');
    excludeIcon.src = './remove.svg';
    excludeButton.appendChild(excludeIcon);

    // Adicionar o check ao buttos
    buttons.appendChild(check);

    // Adicionando botão para excluir task
    buttons.appendChild(excludeButton);

    // Adicionanod buttons a li task
    task.appendChild(buttons);

    // Adicionando a classe que preparamos no css
    task.classList.add('task');

    // Adicionar a li à newTaskList
    newTaskList.appendChild(task);
    // Apagando o texto do input para rebecer uma nova task
    form.task.value = '';
})
//Criando uma variável com o completed task list (ul)
const completedTaskList = document.querySelector(
    '.completed.task-list')

function handleCheck (event) {
    // criar uma variável com o check
    const check = event.target;
    // closest sobe do checkbox até o li da task
    const task = check.closest('li');

    if (check.checked) {
        task.classList.add('completed');
        completedTaskList.appendChild(task);
    } else {
        task.classList.remove('completed');
        newTaskList.appendChild(task);
    }
}

function handleExclude(event) {
    // o clique pode vir da imagem ou do botão, então procuramos o li
    const task = event.target.closest('li');

    task.remove();
}
