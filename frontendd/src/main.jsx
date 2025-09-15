// src/main.jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { registerSW } from 'virtual:pwa-register'

import App from './App.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'

// Register Service Worker for PWA
const updateSW = registerSW({
  onRegistered(r) {
    if (r) {
      // Optional: check for updates every hour
      setInterval(() => r.update(), 60 * 60 * 1000)
    }
  },
  onNeedRefresh() {
    // Called when new version is available
    console.log('🔄 New version available — prompt user to refresh')
    // 👉 You could replace this with a toast/alert + button to call updateSW(true)
  }
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Navbar />
      <App />
      <Footer />
    </BrowserRouter>
  </StrictMode>
)
