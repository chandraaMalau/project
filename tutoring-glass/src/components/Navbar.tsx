import { Link, NavLink } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { cn } from '../lib/utils'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/programs', label: 'Programs' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/contact', label: 'Contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[min(1100px,92%)] transition-all',
        scrolled ? 'backdrop-blur-xl bg-white/10 border border-white/15 shadow-glass rounded-3xl' : 'bg-transparent'
      )}
    >
      <nav className="flex items-center justify-between px-4 py-3">
        <Link to="/" className="font-semibold tracking-wide">
          <span className="text-white">Blue</span><span className="text-primary">Glass</span>
        </Link>
        <div className="hidden md:flex items-center gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'px-3 py-2 rounded-2xl text-sm transition-all',
                  isActive
                    ? 'bg-white/15 text-white shadow-glow'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  )
}
