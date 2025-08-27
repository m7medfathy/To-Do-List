// script.js
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
  const taskList = document.getElementById('taskList');
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const taskCard = document.createElement('div');
    taskCard.className = 'task-card';
    taskCard.innerHTML = `
      <h2>${task.title}</h2>
      <p>${task.description}</p>
      <div class="actions">
        <button class="edit" onclick="editTask(${index})">✏️ Edit</button>
        <button class="delete" onclick="deleteTask(${index})">🗑 Delete</button>
      </div>
    `;
    taskList.appendChild(taskCard);
  });
}

function createTask() {
  const title = document.getElementById('title').value.trim();
  const description = document.getElementById('description').value.trim();
  if (title && description) {
    tasks.push({ title, description });
    saveTasks();
    renderTasks();
    document.getElementById('title').value = '';
    document.getElementById('description').value = '';
  }
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function editTask(index) {
  const newTitle = prompt('Edit Task Title:', tasks[index].title);
  const newDesc = prompt('Edit Task Description:', tasks[index].description);
  if (newTitle !== null && newDesc !== null) {
    tasks[index] = { title: newTitle.trim(), description: newDesc.trim() };
    saveTasks();
    renderTasks();
  }
}

renderTasks();
