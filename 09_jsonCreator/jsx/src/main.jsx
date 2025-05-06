import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import AppSmart from './AppSmart'
import './index.css'
    {/* <App /> */}
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <AppSmart />
  </React.StrictMode>
)
