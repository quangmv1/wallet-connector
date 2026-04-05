import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import AppProvider from './context/AppProvider'
import AppRouter from './router/AppRouter'
import '@coin98-com/wallet-adapter-react-ui/styles.css'
import './index.css'
import AdapterProvider from './context/AdapterProvider'
import Coin98AdapterModal from './components/modals/Coin98AdapterModal'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AdapterProvider>
        <AppProvider>
          <AppRouter />
        </AppProvider>
        <Coin98AdapterModal />
      </AdapterProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
