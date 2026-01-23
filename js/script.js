let todoList = [];

function addTodo() {
    const todoInput = document.getElementById("todo-input").value;
    const todoDate = document.getElementById("todo-date").value;

    if (todoInput === "" || todoDate === "") {
        alert("What to do? When would you do it? Please input both of them!");
        return;
    } else {
        const newTodo = {
            Task: todoInput,
            Date: todoDate,
        };
        todoList.push(newTodo);
        console.log("Todo added:", todoList);
        renderTodos();
    }
}

function deleteAllTodo() {
    console.log("All cleared, yay:D");
    todoList = [];
    renderTodos();
}

function renderTodos() {
    const todoListElement = document.getElementById('todo-list');
    todoListElement.innerHTML = "";

    todoList.forEach((todo, _) => {
        todoListElement.innerHTML += `
        <li>
            <p>${todo.Task} - Due: ${todo.Date}</p>
            <hr/>
        </li>`;
    });
}



function filterthismonthTodo() { 
    const now = new Date();
    const month = now.getMonth() + 1;
    const filteredTodos = todoList.filter(todo => {
        const todoDate = new Date(todo.Date);
        return (todoDate.getMonth() + 1 === month);
    });
    renderTodos(filteredTodos);
}

function renderTodos(todos = todoList) {
    const todoListElement = document.getElementById('todo-list');
    todoListElement.innerHTML = "";
    todos.forEach((todo, _) => {
        todoListElement.innerHTML += `
        <li>
            <p>${todo.Task} - Due: ${todo.Date}</p>
            <hr/>
        </li>`;
    });
}

function unfilterTodo() {
    renderTodos();
}