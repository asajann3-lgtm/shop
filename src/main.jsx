import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import Layout from './Layout.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Shop from './pages/Shop.jsx'
import ShopSingle from './pages/ShopSingle.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Layout />}>
      <Route index element={<App />}/>
      <Route path='/shop' element={<Shop />}/>
      <Route path='/shop/:id' element={<ShopSingle />}/>
      <Route path='/about' element={<About />}/>
      <Route path='/contact' element={<Contact />}/>

      </Route>
    </Routes>
    </BrowserRouter>

  </StrictMode>
)
