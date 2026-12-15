import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AuthProvider } from './context/globalContext.tsx'
import { BrowserRouter } from 'react-router-dom'
import {CountContextProvider} from './context/useCountContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <CountContextProvider>
        <App />
        </CountContextProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
