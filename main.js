// main.js - connects the DOM, the API and the TaskManager
import { fetchTasks } from './api.js';
import { Task, TaskManager } from './taskManager.js';

const manager = new TaskManager();

const loadBtn = document.getElementById('loadTasksBtn');
const taskList = document.getElementById('taskList');
const statusMessage = document.getElementById('statusMessage');
const addForm = document.getElementById('addTaskForm');
const newTitleInput = document.getElementById('newTaskTitle');
const taskCounter = document.getElementById('taskCounter');

function setStatus(text, isError = false) {
  statusMessage.textContent = text;
  statusMessage.classList.toggle('error', isError);
}

function createTaskElement(task) {
  const div = document.createElement('div');
  div.classList.add('task');
  if (task.completed) div.classList.add('completed');

  const span = document.createElement('span');
  span.textContent = task.title;

  const toggleBtn = document.createElement('button');
  toggleBtn.textContent = 'Toggle';
  toggleBtn.addEventListener('click', () => {
    manager.toggleTask(task.id);
    renderTasks();
  });

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.addEventListener('click', () => {
    manager.removeTask(task.id);
    renderTasks();
  });

  div.appendChild(span);
  div.appendChild(toggleBtn);
  div.appendChild(deleteBtn);
  return div;
}

function updateCounter() {
  const done = manager.tasks.filter((t) => t.completed).length;
  taskCounter.textContent = `${done} of ${manager.tasks.length} tasks completed`;
}

function renderTasks() {
  updateCounter();
  // remove old elements
  while (taskList.firstChild) {
    taskList.removeChild(taskList.firstChild);
  }

  if (manager.tasks.length === 0) {
    const empty = document.createElement('p');
    empty.textContent = 'No tasks.';
    taskList.appendChild(empty);
    return;
  }

  manager.tasks.forEach((task) => {
    taskList.appendChild(createTaskElement(task));
  });
}

async function loadTasks() {
  setStatus('Loading tasks...');
  loadBtn.disabled = true;

  try {
    const rawTasks = await fetchTasks();

    // JSON practice: stringify and parse back before creating instances
    const json = JSON.stringify(rawTasks);
    const parsed = JSON.parse(json);

    const tasks = parsed.map((t) => new Task(t.id, t.title, t.completed));
    manager.setTasks(tasks);
    renderTasks();
    setStatus('');
  } catch (error) {
    setStatus(`Could not load tasks: ${error.message}`, true);
  } finally {
    loadBtn.disabled = false;
  }
}

function getNextId() {
  return manager.tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;
}

loadBtn.addEventListener('click', loadTasks);

addForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = newTitleInput.value.trim();
  if (!title) return;
  manager.addTask(new Task(getNextId(), title, false));
  newTitleInput.value = '';
  renderTasks();
});
