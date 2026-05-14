import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app' // Убедись, что файл называется app.jsx (маленькими или большими буквами, как у тебя)
import './styles/globals.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)