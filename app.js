// Form submit er event listener
// Notun todo ekta array te push hobe
// Array er data dom er print kora lagbe

const todoForm = document.getElementById('todoForm');
const inputElement = todoForm.querySelector('[name=title]');
const todoListElement = document.getElementById('todoList');
const submitButton = todoForm.querySelector('[type=submit]');
const todoList = JSON.parse(localStorage.getItem('todoList') ?? '[]');

let editingTodo = null;
let editingIndex = null;

todoForm.addEventListener('submit', function (e) {
    e.preventDefault();
    let todo = inputElement.value.trim();

    if (!todo) {
        return;
    }

    inputElement.value = '';

    if (editingIndex == null) {
        // Add new Todo
        todoList.unshift(todo);
    } else {
        // Update todo
        todoList[editingIndex] = todo;
        submitButton.innerText = 'Add New';
        editingIndex = null;
    }
    localStorage.setItem('todoList', JSON.stringify(todoList));
    displayTodo();
});

function displayTodo() {
    todoListElement.innerHTML = ``;

    todoList.forEach((todo, index) => {
        todoListElement.innerHTML += `<li class="list-group-item d-flex justify-content-between todoItem">
									<span class="todoTitle">${todo}</span>
									<div class="d-flex gap-2">
										<button class="btn btn-sm btn-primary editBtn" data-index=${index}>Edit</button>
										<button class="btn btn-sm btn-danger deleteBtn" data-index=${index}>Delete</button>
									</div>
								</li>`;
    });
    addEditHandler();
    addDeleteHandler();
}

function addDeleteHandler() {
    todoListElement.querySelectorAll('.deleteBtn').forEach((element) => {
        element.addEventListener('click', (e) => {
            // e.target.closest('.todoItem').remove();
            let deleteButton = e.target;
            let index = deleteButton.dataset.index;
            todoList.splice(index, 1);
            localStorage.setItem('todoList', JSON.stringify(todoList));
            displayTodo();
        });
    });
}

function addEditHandler() {
    todoListElement.querySelectorAll('.editBtn').forEach((element) => {
        element.addEventListener('click', (e) => {
            let editButton = e.target;
            editingIndex = editButton.dataset.index;
            inputElement.value = todoList[editingIndex];
            submitButton.innerText = 'Update';
        });
    });
}

displayTodo();
