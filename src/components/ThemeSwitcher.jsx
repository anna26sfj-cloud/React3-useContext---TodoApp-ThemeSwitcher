import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'

// Komponent for å vise og bytte mellom lys og mørk modus
function ThemeSwitcher() {
  const { theme, toggleTheme } = useContext(ThemeContext)

  return (
    <div className="card theme-switcher">
      <h2>Temavelger</h2>
      <div className="theme-row">
        <p>
          Gjeldende tema: <strong>{theme}</strong>
        </p>
        <button className="btn-primary" onClick={toggleTheme}>
          Bytt tema
        </button>
      </div>
    </div>
  )
}

export default ThemeSwitcher
