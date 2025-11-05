// Select elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// Load tasks from localStorage on page load
document.addEventListener('DOMContentLoaded', loadTasks);

// Add Task Event
addBtn.addEventListener('click', addTask);

// Add Task Function
function addTask() {
  const task = taskInput.value.trim();

  if (task === '') {
    alert('Please enter a task!');
    return;
  }

  addTaskToUI(task);
  saveTaskToLocalStorage(task);
  taskInput.value = ''; // clear input
}

// Add task to UI
function addTaskToUI(task) {
  const li = document.createElement('li');
  li.innerHTML = `
    ${task}
    <button class="deleteBtn">Delete</button>
  `;

  // Delete button event
  li.querySelector('.deleteBtn').addEventListener('click', () => {
    li.remove();
    removeTaskFromLocalStorage(task);
  });

  taskList.appendChild(li);
}

// Save to localStorage
function saveTaskToLocalStorage(task) {
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.push(task);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Load from localStorage
function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.forEach(task => addTaskToUI(task));
}

// Remove from localStorage
function removeTaskFromLocalStorage(task) {
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks = tasks.filter(t => t !== task);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}
