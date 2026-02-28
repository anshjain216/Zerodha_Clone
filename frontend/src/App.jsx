import {useRoutes} from "react-router-dom";
import './App.css'
import HomePage from './landing_page/home/HomePage.jsx'
import Signup from './Authentication/Signup.jsx'
import AboutPage from './landing_page/about/AboutPage.jsx'
import ProductPage from './landing_page/products/ProductPage.jsx'
import PricingPage from './landing_page/pricing/PricingPage.jsx'
import SupportPage from './landing_page/support/SupportPage.jsx'
import NotFound from "./landing_page/NotFound.jsx";
import Login from "./Authentication/Login.jsx";
function App() {
  
  let element = useRoutes([
    {
      path:"/",
      element:<HomePage/>
    },
    {
      path:"/signup",
      element:<Signup/>
    },
    {
      path:"/login",
      element:<Login/>
    },
    {
      path:"/about",
      element:<AboutPage/>
    },
    {
      path:"/products",
      element:<ProductPage/>
    },
    {
      path:"/pricing",
      element:<PricingPage/>
    },
    {
      path:"/support",
      element:<SupportPage/>
    },{
      path:"*",
      element:<NotFound/>
    }
  ])
  return element;
}

export default App
