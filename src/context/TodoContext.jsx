import { createContext, useState } from 'react'

// Oppretter kontekst for global todo-tilstand
export const TodoContext = createContext(null)

// Provider som gjør todo-liste og funksjoner tilgjengelig globalt
export function TodoProvider({ children }) {
  const [todos, setTodos] = useState([])

  function addTodo(text) {
    if (!text.trim()) return
    setTodos(prev => [...prev, { id: Date.now(), text, done: false }])
  }

  // Bytter done-status mellom true og false
  function toggleTodo(id) {
    setTodos(prev =>
      prev.map(todo => (todo.id === id ? { ...todo, done: !todo.done } : todo))
    )
  }

  function removeTodo(id) {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }

  return (
    <TodoContext.Provider value={{ todos, addTodo, toggleTodo, removeTodo }}>
      {children}
    </TodoContext.Provider>
  )
}
