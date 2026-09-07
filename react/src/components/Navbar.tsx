import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Button from './Button'

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [menuOpen])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  const navLinks = [
    { name: 'About', to: '/about' },
    { name: 'Services', to: '/services' },
    { name: 'Journal', to: '/journal' },
    { name: 'Contact', to: '/contact' },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5">
      <div className="flex items-center">
        <Link to="/home" className="text-2xl md:text-3xl font-bold text-white font-[Dancing_Script]">
          Viswa Agency
        </Link>
      </div>

      {/* Desktop center nav */}
      <div className="hidden md:flex items-center gap-12">
        {navLinks.map((link) => {
          const isActive = location.pathname === link.to
          return (
            <Link
              key={link.name}
              to={link.to}
              className={`text-sm tracking-wide transition-colors ${
                isActive ? 'text-white' : 'text-white/60 hover:text-white'
              }`}
            >
              {link.name}
            </Link>
          )
        })}
      </div>

      {/* Desktop right - Book button */}
      <div className="hidden md:block">
        <Link to="/book">
          <Button>Book a consultation</Button>
        </Link>
      </div>

      {/* Mobile right - Hamburger */}
      <div className="md:hidden flex items-center">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="relative w-8 h-8 flex flex-col items-center justify-center text-white focus:outline-none"
          aria-label="Toggle menu"
        >
          <span
            className={`block h-0.5 w-7 bg-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              menuOpen ? 'rotate-45 translate-y-[9px]' : ''
            }`}
          />
          <span
            className={`block h-0.5 w-7 bg-white my-1.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              menuOpen ? 'opacity-0 scale-0' : ''
            }`}
          />
          <span
            className={`block h-0.5 w-7 bg-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              menuOpen ? '-rotate-45 -translate-y-[9px]' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile menu panel */}
      <div
        className={`fixed top-0 right-0 h-full w-[85%] max-w-[340px] bg-ink/95 backdrop-blur-xl border-l border-white/10 flex flex-col pt-24 px-8 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-6">
          {navLinks.map((link, index) => {
            const isActive = location.pathname === link.to
            return (
              <Link
                key={link.name}
                to={link.to}
                className={`text-lg tracking-wide transition-colors ${
                  isActive ? 'text-white' : 'text-white/60 hover:text-white'
                }`}
                style={{
                  animation: menuOpen
                    ? `slideIn 0.5s ease-out forwards`
                    : 'none',
                  animationDelay: `${150 + index * 75}ms`,
                  opacity: menuOpen ? 1 : 0,
                  transform: menuOpen ? 'translateX(0)' : 'translateX(20px)',
                }}
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </Link>
            )
          })}
          <Link
            to="/book"
            className={`text-lg tracking-wide transition-colors ${
              location.pathname === '/book' ? 'text-white' : 'text-white/60 hover:text-white'
            }`}
            style={{
              animation: menuOpen ? `slideIn 0.5s ease-out forwards` : 'none',
              animationDelay: '450ms',
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? 'translateX(0)' : 'translateX(20px)',
            }}
            onClick={() => setMenuOpen(false)}
          >
            Book a Consultation
          </Link>
        </div>
        <div className="mt-auto pb-12">
          <Link to="/book" className="block">
            <Button
              className="w-full"
              style={{
                animation: menuOpen
                  ? `slideIn 0.5s ease-out forwards`
                  : 'none',
                animationDelay: '500ms',
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? 'translateX(0)' : 'translateX(20px)',
              }}
            >
              Book a consultation
            </Button>
          </Link>
        </div>
      </div>

      {/* Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[-1] md:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </nav>
  )
}

export default Navbar