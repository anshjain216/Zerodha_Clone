import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './components/App.jsx'
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import ProtectRoutes from './protectRoutes.jsx';
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path='/*' element={
        <ProtectRoutes><App/></ProtectRoutes>
        
        }/>
    </Routes>
    </BrowserRouter>
  </StrictMode>,
)
