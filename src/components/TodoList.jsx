import { useContext } from 'react'
import { TodoContext } from '../context/TodoContext'

// Komponent som leser og viser alle todos fra context
function TodoList() {
  const { todos, toggleTodo, removeTodo } = useContext(TodoContext)

  if (todos.length === 0) {
    return <p className="empty-list">Ingen oppgaver ennå. Legg til en!</p>
  }

  return (
    <ul className="todo-list">
      {todos.map(todo => (
        <li key={todo.id} className={`todo-item${todo.done ? ' done' : ''}`}>
          <input
            type="checkbox"
            checked={todo.done}
            onChange={() => toggleTodo(todo.id)}
          />
          <span>{todo.text}</span>
          <button className="btn-remove" onClick={() => removeTodo(todo.id)}>
            X
          </button>
        </li>
      ))}
    </ul>
  )
}

export default TodoList
