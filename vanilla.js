// Add new button click event/ form submit event handler add kora lagbe
// Input field er value todo list er moddhe show korte hobe

const todoForm = document.getElementById('todoForm');
const inputElement = todoForm.querySelector('[name=title]');
const todoList = document.getElementById('todoList');
const submitButton = todoForm.querySelector('[type=submit]');

let editingTodo = null;

todoForm.addEventListener('submit', function (e) {
    e.preventDefault();
    let todo = inputElement.value.trim();

    if (!todo) {
        return;
    }

    inputElement.value = '';

    if (editingTodo != null) {
        todoList.innerHTML += `<li class="list-group-item d-flex justify-content-between todoItem">
									<span class="todoTitle">${todo}</span>
									<div class="d-flex gap-2">
										<button class="btn btn-sm btn-primary editBtn">Edit</button>
										<button class="btn btn-sm btn-danger deleteBtn" >Delete</button>
									</div>
								</li>`;

        todoList.querySelectorAll('.deleteBtn').forEach((element) => {
            element.addEventListener('click', (e) => e.target.closest('.todoItem').remove());
        });

        todoList.querySelectorAll('.editBtn').forEach((element) => {
            element.addEventListener('click', (e) => {
                editingTodo = e.target.closest('.todoItem');
                let todoTitle = editingTodo.querySelector('.todoTitle').innerText.trim();
                inputElement.value = todoTitle;
                submitButton.innerText = 'Update';
                isEditing = true;
            });
        });
    } else {
        editingTodo.querySelector('.todoTitle').innerText = todo;
        editingTodo = null;
    }
});
