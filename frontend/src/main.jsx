import { StrictMode } from 'react'
import { BrowserRouter } from 'react-router'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ApiProvider } from './Content.jsx'

createRoot(document.getElementById('root')).render(
  
  <ApiProvider>
    <BrowserRouter basename='/billing-software'>
    <App />
  </BrowserRouter>
  </ApiProvider>
  
   
  
)
