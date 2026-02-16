import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import "./App.css"
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Dashboard } from './pages/Dashboard.jsx'
import { UserProvider } from './context/UserProvider.jsx'
import { ProductDetail } from './pages/ProductDetail.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
        <UserProvider>
            <Routes>
                <Route path="/" element={<App />} />
                <Route path="/dashboard" element={<Dashboard />}>
                    <Route path="produto/:id" element={<ProductDetail />} />
                </Route>
            </Routes>
        </UserProvider>
    </BrowserRouter>
  </StrictMode>,
)
