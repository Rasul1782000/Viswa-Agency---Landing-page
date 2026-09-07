import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollToTop from './ScrollToTop'
import Starfield from './Starfield'

const Layout: React.FC = () => {
  return (
    <div className="relative bg-black min-h-screen">
      <Starfield />
      <div className="relative z-10">
        <ScrollToTop />
        <Navbar />
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default Layout