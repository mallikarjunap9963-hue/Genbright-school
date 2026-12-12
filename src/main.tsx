import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

function startWelcomeSession() {
  try {
    const key = 'genbright:welcome-seen'
    if (window.sessionStorage.getItem(key)) return false
    window.sessionStorage.setItem(key, '1')
    return !document.referrer || new URL(document.referrer).origin !== window.location.origin
  } catch {
    // Browsers that block session storage should still allow uninterrupted navigation.
    return false
  }
}

const showWelcome = startWelcomeSession()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App showWelcome={showWelcome} />
  </StrictMode>,
)
