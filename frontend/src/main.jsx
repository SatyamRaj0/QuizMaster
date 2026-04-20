import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#0d1428',
            color: '#e8eeff',
            border: '1px solid #1a2540',
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.875rem',
          },
          success: {
            iconTheme: { primary: '#00ff88', secondary: '#050810' },
          },
          error: {
            iconTheme: { primary: '#ff2d78', secondary: '#050810' },
          },
          duration: 3000,
        }}
      />
    </BrowserRouter>
  </React.StrictMode>
)
