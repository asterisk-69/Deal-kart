import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Show a placeholder if any image fails to load
const FALLBACK_IMG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><rect width="400" height="400" fill="#f3f4f6"/><g fill="none" stroke="#9ca3af" stroke-width="12" stroke-linejoin="round"><rect x="110" y="120" width="180" height="160" rx="16"/><circle cx="165" cy="175" r="18"/><path d="M120 265l60-55 45 40 30-25 35 30"/></g></svg>'
  )

window.addEventListener(
  'error',
  (e) => {
    const el = e.target
    if (el && el.tagName === 'IMG' && !el.dataset.fallback) {
      el.dataset.fallback = '1'
      el.src = FALLBACK_IMG
    }
  },
  true
)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)