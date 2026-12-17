// backend/server.js
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Enable CORS for requests from the React frontend (port 3000)
app.use(cors());
// Parse incoming JSON request bodies
app.use(express.json());

// In-memory array for To-Do list items
let todos = [
  { id: 1, task: 'Learn Express.js', completed: false },
  { id: 2, task: 'Build a Full-Stack App', completed: false },
];

// 1. GET /todos - Get all To-Do items
app.get('/todos', (req, res) => {
  res.status(200).json(todos);
});

// 2. POST /todos - Create a new To-Do item (with duplicate check)
app.post('/todos', (req, res) => {
  const { task } = req.body;

  // 400 Bad Request if task is missing or empty
  if (!task || task.trim() === '') {
    return res.status(400).json({ message: 'Invalid request: task is required.' });
  }

  // 409 Conflict if duplicate task already exists (case-insensitive)
  const isDuplicate = todos.some(
    (t) => t.task.toLowerCase() === task.trim().toLowerCase()
  );
  if (isDuplicate) {
    return res.status(409).json({ message: 'Task already exists!' });
  }

  // 201 Created for successful creation
  const newTodo = {
    id: todos.length > 0 ? todos[todos.length - 1].id + 1 : 1,
    task: task.trim(),
    completed: false,
  };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// 3. PUT /todos/:id - Update an existing To-Do item
app.put('/todos/:id', (req, res) => {
  const { id } = req.params;
  const { task, completed } = req.body;
  const todo = todos.find((t) => t.id === parseInt(id));

  if (!todo) {
    return res.status(404).json({ message: 'To-Do not found.' });
  }

  // 400 Bad Request if trying to update with an empty task
  if (task !== undefined && task.trim() === '') {
    return res.status(400).json({ message: 'Invalid request: task cannot be empty.' });
  }

  if (task !== undefined) todo.task = task.trim();
  if (completed !== undefined) todo.completed = completed;

  // 200 OK for successful update
  res.status(200).json(todo);
});

// 4. DELETE /todos/:id - Delete a specific To-Do item
app.delete('/todos/:id', (req, res) => {
  const { id } = req.params;
  const exists = todos.some((t) => t.id === parseInt(id));

  if (!exists) {
    return res.status(404).json({ message: 'To-Do not found.' });
  }

  todos = todos.filter((t) => t.id !== parseInt(id));

  // 204 No Content for successful deletion
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});