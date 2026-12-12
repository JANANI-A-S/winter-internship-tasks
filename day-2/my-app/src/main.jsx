import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import CallApi from './CallApi'

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <App /> 
    {/* <CallApi /> */}
  </StrictMode>,
)
