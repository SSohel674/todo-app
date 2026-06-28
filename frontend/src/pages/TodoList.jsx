import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    fetchTodos();
  }, []);

  function fetchTodos() {
    axios
      .get("http://localhost:5000/api/todos")
      .then((res) => setTodos(res.data))
      .catch((err) => console.log(err));
  }

  function addTodo() {
    if (title.trim() === "") return;

    axios
      .post("http://localhost:5000/api/todos", {
        title,
        description,
      })
      .then(() => {
        setTitle("");
        setDescription("");
        fetchTodos();
      })
      .catch((err) => console.log(err));
  }

  function deleteTodo(id) {
    axios
      .delete(`http://localhost:5000/api/todos/${id}`)
      .then(() => fetchTodos())
      .catch((err) => console.log(err));
  }

  function completeTodo(id) {
    axios
      .put(`http://localhost:5000/api/todos/${id}`, {
        completed: true,
      })
      .then(() => fetchTodos())
      .catch((err) => console.log(err));
  }

  return (
    <div className="container">
      <h1>Todo List</h1>

      <input
        type="text"
        placeholder="Enter title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Enter description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button className="add-btn" onClick={addTodo}>
        Add Todo
      </button>

      {todos.map((todo) => (
        <div key={todo.id} className="todo-card">
          <h3>{todo.title}</h3>

          <p>{todo.description}</p>

          <p className="status">
            Status:
            {todo.completed
              ? " ✅ Completed"
              : " ⏳ Pending"}
          </p>

          <Link to={`/todo?id=${todo.id}`}>
            View Details
          </Link>

          <div className="button-group">
            {!todo.completed && (
              <button
                className="complete-btn"
                onClick={() => completeTodo(todo.id)}
              >
                Mark Complete
              </button>
            )}

            <button
              className="delete-btn"
              onClick={() => deleteTodo(todo.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TodoList;