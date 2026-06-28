const express = require("express");
const fs = require("fs");
const path = require("path");
const { v4: uuidv4 } = require("uuid");

const router = express.Router();

const filePath = path.join(__dirname, "../data/todos.json");

// Read todos from file
function getTodos() {
  const data = fs.readFileSync(filePath, "utf8");
  return JSON.parse(data);
}

// Save todos to file
function saveTodos(todos) {
  fs.writeFileSync(
    filePath,
    JSON.stringify(todos, null, 2)
  );
}

// Get all todos
router.get("/", (req, res) => {
  res.json(getTodos());
});

// Get single todo by id
router.get("/:id", (req, res) => {
  const todos = getTodos();

  const todo = todos.find(
    (t) => t.id === req.params.id
  );

  if (!todo) {
    return res.status(404).json({
      message: "Todo not found",
    });
  }

  res.json(todo);
});

// Create a new todo
router.post("/", (req, res) => {
  const todos = getTodos();

  const newTodo = {
    id: uuidv4(),
    title: req.body.title,
    description: req.body.description,
    completed: false,
  };

  todos.push(newTodo);
  saveTodos(todos);

  res.status(201).json(newTodo);
});

// Update a todo
router.put("/:id", (req, res) => {
  const todos = getTodos();

  const index = todos.findIndex(
    (t) => t.id === req.params.id
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Todo not found",
    });
  }

  todos[index] = {
    ...todos[index],
    ...req.body,
  };

  saveTodos(todos);

  res.json(todos[index]);
});

// Delete a todo
router.delete("/:id", (req, res) => {
  let todos = getTodos();

  todos = todos.filter(
    (t) => t.id !== req.params.id
  );

  saveTodos(todos);

  res.json({
    message: "Todo deleted",
  });
});

module.exports = router;