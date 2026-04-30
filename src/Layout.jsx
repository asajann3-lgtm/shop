import React from 'react'
import Header from './components/Header'
import { Outlet } from 'react-router-dom'

function Layout() {
  return (
    <div>
        <Header />
        <Outlet />
        <footer>
            <h1>Footer</h1>
        </footer>
      
    </div>
  )
}

export default Layout
