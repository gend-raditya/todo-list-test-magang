let todos = [];
let editIndex = null;

/* Open and Close modal */
function openModal(isEdit = false) {
    document.getElementById("modal").style.display = "flex";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
    document.getElementById("todoInput").value = "";
    editIndex = null;
}

/* Save Todo (Add / Edit) */
function saveTodo() {
    const input = document.getElementById("todoInput");
    const text = input.value.trim();
    if (!text) return;

    if (editIndex !== null) {
        todos[editIndex].text = text;
    } else {
        todos.push({ text, completed: false });
    }

    input.value = "";
    editIndex = null;
    closeModal();
    render();
}

/* Toggle complete */
function toggleComplete(i) {
    todos[i].completed = !todos[i].completed;
    render();
}

/* Edit */
function editTodo(i) {
    editIndex = i;
    document.getElementById("todoInput").value = todos[i].text;
    openModal();
}

/* Delete */
function deleteTodo(i) {
    todos.splice(i, 1);
    render();
}

/* Show full detail */
function showDetail(text) {
    document.getElementById("detailText").textContent = text;
    document.getElementById("detailModal").style.display = "flex";
}

function closeDetail() {
    document.getElementById("detailModal").style.display = "none";
}

/* Render list */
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
            <span onclick="showDetail('${todo.text.replace(/'/g, "\\'")}')" 
                  class="${todo.completed ? "completed" : ""}">
                  ${todo.text}
            </span>

            <div>
                <button class="btn-toggle" onclick="toggleComplete(${i})">✔</button>
                <button class="btn-edit" onclick="editTodo(${i})">Edit</button>
                <button class="btn-delete" onclick="deleteTodo(${i})">Hapus</button>
            </div>
        `;

        list.appendChild(li);
    });
}
