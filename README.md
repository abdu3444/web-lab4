# Lab 4 – Dynamic Task Dashboard (Vanilla JavaScript)

**Student:** Abdurrahman Gözen – 230408029
**Course:** CMP309 Web Programming

## How to run
The scripts are ES modules (`<script type="module">`), so the page must be opened through a
local web server, not by double-clicking the file. For example:
- VS Code "Live Server" extension, or
- `npx serve .` / `python -m http.server` in this folder, then open `http://localhost:<port>`.

## File organization
```
web-lab4/
├─ index.html       Page structure: heading, Load Tasks button, add-task form, status message, task list
├─ style.css        Simple styles; .task.completed shows a line-through
├─ api.js           fetchTasks(): returns a Promise that resolves after 1500 ms with the raw tasks
├─ taskManager.js   Task class (read-only id, toggle() returns a new Task) and TaskManager class
│                   (setTasks, addTask, removeTask, toggleTask – all immutable)
├─ main.js          Event listeners, async/await loading, JSON stringify/parse, rendering with DOM methods
└─ README.md
```

## How it works
1. Clicking **Load Tasks** shows "Loading tasks..." and waits for `fetchTasks()` with `await`.
2. The raw data is converted to JSON with `JSON.stringify` and back with `JSON.parse`, then turned
   into `Task` objects and stored in the `TaskManager`.
3. `renderTasks()` clears the list and creates a `div.task` with a `span`, a **Toggle** and a
   **Delete** button for every task using `createElement` and `appendChild`.
4. Toggle and Delete call the manager (which creates new arrays / new objects) and render again.
5. Errors while loading are caught with `try/catch` and shown in `#statusMessage`.

## Challenges
- Keeping the state immutable: instead of changing `task.completed`, `toggle()` returns a new
  `Task`, and the manager always builds a new array with `map`, `filter` or the spread operator.
- Modules do not work from `file://`, so I had to run the page with a small local server.
- Removing old elements before rendering again, otherwise the list was duplicated.
