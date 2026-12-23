import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Resume from './components/Resume.jsx'
import './index.css'
import './editorial.css'

createRoot(document.getElementById('root')).render(<React.StrictMode>{new URLSearchParams(window.location.search).has('resume') ? <Resume /> : <App />}</React.StrictMode>)
