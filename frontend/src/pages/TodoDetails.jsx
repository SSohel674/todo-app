import { useEffect, useState } from "react";
import axios from "axios";
import {
  useSearchParams,
  Link
} from "react-router-dom";

function TodoDetails() {
  const [todo, setTodo] = useState(null);

  const [params] = useSearchParams();
  const id = params.get("id");

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/todos/${id}`)
      .then((res) => setTodo(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!todo) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="container">
      <h1>Todo Details</h1>

      <div className="todo-card">
        <h2>{todo.title}</h2>

        <p>{todo.description}</p>

        <p className="status">
          Status:
          {todo.completed
            ? " ✅ Completed"
            : " ⏳ Pending"}
        </p>

        <Link to="/">
          ← Back to Todo List
        </Link>
      </div>
    </div>
  );
}

export default TodoDetails;