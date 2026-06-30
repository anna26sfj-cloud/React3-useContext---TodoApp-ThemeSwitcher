import { useContext, useState } from 'react'
import { TodoContext } from '../context/TodoContext'

// Komponent for å skrive inn og legge til nye todos
function AddTodo() {
  const { addTodo } = useContext(TodoContext)
  const [inputValue, setInputValue] = useState('')

  function handleAdd() {
    addTodo(inputValue)
    setInputValue('')
  }

  // Tillater å legge til todo ved å trykke Enter
  function handleKeyDown(e) {
    if (e.key === 'Enter') handleAdd()
  }

  return (
    <div className="add-todo">
      <input
        type="text"
        value={inputValue}
        onChange={e => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Skriv en ny oppgave..."
      />
      <button className="btn-primary" onClick={handleAdd}>
        Legg til
      </button>
    </div>
  )
}

export default AddTodo
