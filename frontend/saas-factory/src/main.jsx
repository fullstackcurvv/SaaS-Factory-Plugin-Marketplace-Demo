import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { UIEngineProvider } from '@core/ui-engine/UIEngine'
import AppRouter from '@core/router/AppRouter'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <UIEngineProvider>
        <AppRouter />
      </UIEngineProvider>
    </BrowserRouter>
  </StrictMode>
)
