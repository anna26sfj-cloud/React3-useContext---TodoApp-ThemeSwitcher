import { useContext } from 'react'
import { ThemeProvider, ThemeContext } from './context/ThemeContext'
import { TodoProvider } from './context/TodoContext'
import ThemeSwitcher from './components/ThemeSwitcher'
import AddTodo from './components/AddTodo'
import TodoList from './components/TodoList'
import './App.css'

// Indre komponent som leser tema og bruker det som CSS-klasse
function ThemedApp() {
  const { theme } = useContext(ThemeContext)

  return (
    <div className={`app ${theme}`}>
      <h1>useContext – Todo & Tema</h1>

      <ThemeSwitcher />

      <div className="card">
        <h2>Todo-liste</h2>
        <AddTodo />
        <TodoList />
      </div>
    </div>
  )
}

// Hovedkomponent som wrapper alt med ThemeProvider og TodoProvider
function App() {
  return (
    <ThemeProvider>
      <TodoProvider>
        <ThemedApp />
      </TodoProvider>
    </ThemeProvider>
  )
}

export default App
