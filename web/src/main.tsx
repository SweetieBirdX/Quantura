import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { PresentationPreferences } from '@/app/presentation-preferences'
import { AppProvider } from '@/app/app-provider'
import { App } from '@/app/app'
import { ErrorBoundary } from '@/app/error-boundary'
import { bootstrap } from '@/app/bootstrap'
import '@/styles/index.css'

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('Uygulama kökü bulunamadı.')
const runtime = bootstrap()

createRoot(rootElement).render(
  <StrictMode>
    <AppProvider runtime={runtime}>
      <ErrorBoundary><PresentationPreferences><App /></PresentationPreferences></ErrorBoundary>
    </AppProvider>
  </StrictMode>,
)
