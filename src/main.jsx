import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ButtonShowcase from './ButtonShowcase.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ButtonShowcase />
  </StrictMode>,
)
