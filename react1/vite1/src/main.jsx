import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Greeting, Person } from './Greeting.jsx'
import Running from './Running.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Greeting />
    <Person />

  </StrictMode>,
)
