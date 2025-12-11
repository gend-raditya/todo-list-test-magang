let todos = [];

function openModal() {
    document.getElementById("modal").style.display = "flex";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

function addTodo() {
    const input = document.getElementById("todoInput");
    if (input.value.trim() === "") return;

    todos.push({ text: input.value, completed: false });
    input.value = "";
    closeModal();
    render();
}

function toggleComplete(index) {
    todos[index].completed = !todos[index].completed;
    render();
}

function editTodo(index) {
    const newText = prompt("Edit to-do:", todos[index].text);
    if (newText !== null && newText.trim() !== "") {
        todos[index].text = newText;
        render();
    }
}

function deleteTodo(index) {
    todos.splice(index, 1);
    render();
}

function render() {
    const list = document.getElementById("todoList");
    const empty = document.getElementById("emptyState");
    list.innerHTML = "";

    if (todos.length === 0) {
        empty.style.display = "block";
        return;
    }
    empty.style.display = "none";

    todos.forEach((todo, i) => {
        const li = document.createElement("li");
        li.innerHTML = `
            <span class="${todo.completed ? "completed" : ""}">${todo.text}</span>
            <div>
                <button onclick="toggleComplete(${i})">✔</button>
                <button onclick="editTodo(${i})">Edit</button>
                <button onclick="deleteTodo(${i})">Hapus</button>
            </div>
        `;
        list.appendChild(li);
    });
}
