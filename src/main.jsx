import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import "./lib/i18n/I18n.js";
import ErrorBoundary from './errorBondery/errorBondery.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary/>
    <App />
    <ErrorBoundary/>
  </StrictMode>,
)
