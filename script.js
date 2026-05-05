// Save to LocalStorange
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

// Initial render
window.onload = renderTasks;

// Add new task (FR-1)
function taskAdd() {
    let input = document.getElementById('input-task');

    if (!input.value.trim()) return alert("Type something!");

    tasks.push({ id: Date.now(), text: input.value, status: 'pending' });
    input.value = "";
    refresh();
}

// Update status (FR-3) and Delete (FR-4)
function toggle(id) {
    tasks.forEach(t => { if (t.id == id) t.status = t.status == 'pending' ? 'completed' : 'pending'; });
    refresh();
}

function remove(id) {
    if (confirm("Delete this?")) {
        tasks = tasks.filter(t => t.id != id);
        refresh();
    }
}

// Filtering (FR-5)
function filterTasks(type) {
    currentFilter = type;
    let btns = document.querySelectorAll('.filter-btn');
    btns.forEach(b => b.classList.toggle('active', b.innerText.toLowerCase().includes(type)));
    renderTasks();
}

// Save and UI Update (FR-6)
function refresh() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}

// Display List (FR-2)
function renderTasks() {
    let list = document.getElementById('task-list');
    list.innerHTML = "";

    tasks.forEach(t => {
        if (currentFilter != 'all' && t.status != currentFilter) return;

        let li = document.createElement('li');
        
        li.className = 'task-item' + (t.status == 'completed' ? ' completed' : '');
        li.innerHTML = `
            <span onclick="toggle(${t.id})" style="flex:1; cursor:pointer">${t.text}</span>
            <button onclick="remove(${t.id})" style="color:red; border:none; background:none; cursor:pointer"> 🗑️ </button>
        `;
        list.appendChild(li);
    });
}

// Press Enter support (NFR-1)
document.addEventListener('keypress', (e) => { if (e.key == 'Enter') taskAdd(); });