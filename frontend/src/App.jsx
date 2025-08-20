import { useState, useEffect } from 'react'
import './App.css'
import TaskForm from './TaskForm'
import TaskList from './TaskList'

function App() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchTodos = async () => {
    setLoading(true)
    const response = await fetch("http://127.0.0.1:5000/todos");
    const data = await response.json()
    setTodos(data.todos);
    setLoading(false)
  };

  useEffect(() => {
    fetchTodos()
  }, [])

  const onUpdate = () => {
    fetchTodos()
  }

  return (
    <>
      <h1>Todo List</h1>
      <TaskForm updateCallback={onUpdate} />
      <div className='tasksContainer'>
        <h2>Todos</h2>
      
        {loading ? <h1>Loading...</h1> : todos.length === 0 ? <p>No Todos Yet</p> : todos.map((todo, index) => (
          <TaskList
            task={todo.task}
            completed={todo.completed}
            createdAt={todo.createdAt}
            id={todo.id}
            updateCallback={onUpdate}
            key={index} />
        )
        )}
      </div>
    </>
  )
}

export default App
