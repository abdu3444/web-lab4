// taskManager.js - classes and immutable state

export class Task {
  constructor(id, title, completed = false) {
    Object.defineProperty(this, 'id', {
      value: id,
      writable: false,
      configurable: false,
      enumerable: true,
    });
    this.title = title;
    this.completed = completed;
  }

  // returns a NEW Task, the current one is not changed
  toggle() {
    return new Task(this.id, this.title, !this.completed);
  }
}

export class TaskManager {
  constructor() {
    this.tasks = [];
  }

  setTasks(tasks) {
    this.tasks = [...tasks];
  }

  addTask(task) {
    this.tasks = [...this.tasks, task];
  }

  removeTask(taskId) {
    this.tasks = this.tasks.filter((task) => task.id !== taskId);
  }

  toggleTask(taskId) {
    this.tasks = this.tasks.map((task) => (task.id === taskId ? task.toggle() : task));
  }
}
