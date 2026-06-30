import { createContext, useState } from 'react'

// Oppretter kontekst for global tematilstand (lys/mørk)
export const ThemeContext = createContext(null)

// Provider som gjør tema tilgjengelig for alle underkomponenter
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light')

  function toggleTheme() {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'))
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
