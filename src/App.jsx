import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios';

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");


  async function getTodos() {
    const res = await axios.get("http://localhost:8000/todos");
    setTodos(res.data);
  }

  async function addTodo() {
    if (!title) return;

    await axios.post("http://localhost:8000/todos", {title: title});
    setTitle("");
    getTodos();
  }

  async function deleteTodo(id) {
    await axios.delete(`http://localhost:8000/todos/${id}`);
    getTodos();
  }

  useEffect(() => {
    getTodos();
  },[]);

  return (
    <>
    <div>
      <h1>Todo App</h1>
      <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
      <button onClick={addTodo}>Add Todo</button>
    </div>
    <div>
      {todos.length === 0 ? <p>No todos</p> : todos.map((todo)=>(
        <div key={todo.id}>
          <p>{todo.title}</p>
          <button onClick={() => deleteTodo(todo.id)}>Delete</button>
        </div>
      ))}
    </div>
    </>
  )
}

export default App
