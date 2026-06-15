import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { TrackingProvider } from './context/TrackingContext'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <TrackingProvider>
      <App />
    </TrackingProvider>
  </React.StrictMode>,
)