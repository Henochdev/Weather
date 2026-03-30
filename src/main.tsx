import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { SettingsProvider } from './context/SettingsContext'
import './index.css'
import './theme.css'
import './animations.css'
import './Weather.css'
import App from './Weather.tsx'

const root = createRoot(document.getElementById('root')!)
root.render(
  <StrictMode>
    <SettingsProvider>
      <App />
    </SettingsProvider>
  </StrictMode>,
)
