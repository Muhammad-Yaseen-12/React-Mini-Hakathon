import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import CartContextProvider from './context/CartContextProvider.jsx'
createRoot(document.getElementById('root')).render(
  <CartContextProvider>
    <App />
  </CartContextProvider>
)
