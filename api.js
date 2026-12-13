// api.js - simulates a server request

const rawTasks = [
  { id: 1, title: 'Study JavaScript', completed: false },
  { id: 2, title: 'Practice DOM', completed: true },
  { id: 3, title: 'Read Async Patterns', completed: false },
];

export function fetchTasks() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(rawTasks);
    }, 1500);
  });
}
