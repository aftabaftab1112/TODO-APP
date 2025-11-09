const inputBox = document.getElementById('inputBox');
const todoList = document.getElementById('todoList');
const addBtn = document.getElementById('addBtn');

window.onload = () => {
    loadTodos();
    updateEmptyState();
};

addBtn.onclick = addTodo;

inputBox.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTodo();
});

function addTodo() {
    const text = inputBox.value.trim();
    if (!text) {
        alert("Please write something beautiful!");
        return;
    }

    const div = document.createElement('div');
    div.className = 'todo-item';
    div.innerHTML = `
        <span class="todo-text">${text}</span>
        <button class="delete-btn" onclick="deleteTodo(this)">
            <i class="fas fa-trash"></i>
        </button>
    `;
    todoList.appendChild(div);
    saveTodos();
    updateEmptyState();
    inputBox.value = '';
}

function deleteTodo(btn) {
    const item = btn.parentElement;
    item.style.animation = 'slideIn 0.5s reverse';
    setTimeout(() => {
        item.remove();
        saveTodos();
        updateEmptyState();
    }, 400);
}

function updateEmptyState() {
    const items = todoList.querySelectorAll('.todo-item');
    let empty = todoList.querySelector('.empty');
    
    if (items.length === 0) {
        if (!empty) {
            todoList.innerHTML = `<div class="empty">
                <i class="fas fa-clipboard-list"></i>
                No tasks yet! Add one above
            </div>`;
        }
    } else if (empty) {
        empty.remove();
    }
}

function saveTodos() {
    const todos = [];
    document.querySelectorAll('.todo-text').forEach(span => {
        todos.push(span.textContent);
    });
    localStorage.setItem('beautifulTodos', JSON.stringify(todos));
}

function loadTodos() {
    const saved = localStorage.getItem('beautifulTodos');
    if (saved) {
        JSON.parse(saved).forEach(text => {
            const div = document.createElement('div');
            div.className = 'todo-item';
            div.innerHTML = `
                <span class="todo-text">${text}</span>
                <button class="delete-btn" onclick="deleteTodo(this)">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            todoList.appendChild(div);
        });
    }
}