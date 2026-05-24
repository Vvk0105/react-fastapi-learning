import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios';

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  async function signup(params) {
    try{
      await axios.post("http://localhost:8000/signup",{
        email,
        password
      })
      alert("Signup successful")
      setEmail("")
      setPassword("")
    } catch (error) {
      console.log(error);
    }
  }

  async function login(params) {
    try{
      const res = await axios.post("http://localhost:8000/login",{
        email,
        password
      })      
      localStorage.setItem("token", res.data.access_token)

      getTodos()
      alert("Login successful")

      setEmail("")
      setPassword("")
    } catch (error) {
      console.log(error);
    }
  }


  async function getTodos() {
    try {
      const token = localStorage.getItem("token")
      const res = await axios.get("http://localhost:8000/todos",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setTodos(res.data);
    } catch(error) {
      console.log(error);
    }
  }

  async function addTodo() {
    try {
      const token = localStorage.getItem("token")

      if (!title) return;
  
      await axios.post("http://localhost:8000/todos", {title: title}, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setTitle("");
      getTodos();
    } catch (error) {
      console.log(error);
    }
  }

  async function deleteTodo(id) {
    try {
      const token = localStorage.getItem("token")

      await axios.delete(`http://localhost:8000/todos/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      getTodos();
    } catch (error){
      console.log(error);
    }
  }

  async function makeAsComplet(id) {
    try {
      await axios.patch(`http://localhost:8000/todos/${id}/complete`)
      alert('todo completed')
      getTodos();
    } catch (error) {
      console.log(error);
    }
  }

  async function logout() {
    localStorage.removeItem("token")

    setTodos([])
    
    alert('Logged out')
  }

  useEffect(() => {
    const token = localStorage.getItem("token")

    if (token) {
      getTodos();
    }
    
  },[]);

  return (
    <>
    <div>
      <div>
        <h1>Login/Signup</h1>
        <input type="text" value={email} placeholder='Email' onChange={(e)=> setEmail(e.target.value)} /> <br /><br />
        <input type="text" value={password} placeholder='Password' onChange={(e)=> setPassword(e.target.value)} /> <br /><br />
        <button onClick={signup}>Signup</button>
        <button onClick={login}>Login</button>
        <button onClick={logout}>Logout</button>
      </div>
      <h2>Todo App</h2>
      <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
      <button onClick={addTodo}>Add Todo</button>
    </div>
    <div>
      {todos.length === 0 ? <p>No todos</p> : todos.map((todo)=>(
        <div key={todo.id}>
          <p>{todo.title}</p>
          <p>Completed: {todo.completed ? 'yes' : 'no'}</p>
          <button onClick={() => makeAsComplet(todo.id)}>Completed</button>
          <button onClick={() => deleteTodo(todo.id)}>Delete</button>
        </div>
      ))}
    </div>
    </>
  )
}

export default App
