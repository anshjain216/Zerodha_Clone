import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter as Router } from 'react-router-dom'
import Navbar from './landing_page/Navbar.jsx'
import Footer from './landing_page/Footer.jsx'
createRoot(document.getElementById('root')).render(

  
  <Router>
    <Navbar />
     <App />
     <Footer />
  </Router>


)
