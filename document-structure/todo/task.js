const form = document.getElementById('tasks__form');
const input = document.getElementById('task__input');
const list = document.getElementById('tasks__list');

const tasks = JSON.parse(localStorage.getItem('tasks')) || [];

tasks.forEach((task) => {
    const div = document.createElement('div');
    div.classList.add('task');
    
    const childDiv = document.createElement('div');
    childDiv.classList.add('task__title');
    childDiv.textContent = task;
    div.append(childDiv);

    const childA = document.createElement('a');
    childA.classList.add('task__remove');
    childA.textContent = '×';
    div.append(childA);

    list.append(div);

    childA.addEventListener('click', (event) => {
        event.preventDefault();

        const index = tasks.indexOf(task);
        tasks.splice(index, 1);

        localStorage.setItem('tasks', JSON.stringify(tasks));

        childA.parentElement.remove();
    });
});


form.addEventListener('submit', (event) => {
    event.preventDefault();

    const text = input.value.trim();

    if (text) {
        const div = document.createElement('div');
        div.classList.add('task');
        
        const childDiv = document.createElement('div');
        childDiv.classList.add('task__title');
        childDiv.textContent = text;
        div.append(childDiv);

        const childA = document.createElement('a');
        childA.classList.add('task__remove');
        childA.textContent = '×';
        div.append(childA);   
        
        list.append(div);

        childA.addEventListener('click', (event) => {
            event.preventDefault();

            const index = tasks.indexOf(text);
            tasks.splice(index, 1);

            localStorage.setItem('tasks', JSON.stringify(tasks));

            childA.parentElement.remove();
        });

        tasks.push(text);
        localStorage.setItem('tasks', JSON.stringify(tasks));

        input.value = '';
    }
});