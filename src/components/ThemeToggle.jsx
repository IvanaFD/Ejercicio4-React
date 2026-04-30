import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import '../styles/ThemeToggle.css'

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button className={`theme-switch ${theme}`} onClick={toggleTheme}>
      <Sun size={20} />
      <span className="theme-switch-thumb" />
      <Moon size={20} />
    </button>
  )
}

export default ThemeToggle
