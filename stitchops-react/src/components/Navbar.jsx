import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo.jsx'
import { NAV } from '../data/site.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname, hash } = useLocation()

  // close the mobile menu whenever the route changes
  useEffect(() => setOpen(false), [pathname, hash])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // lock page scroll + close on Escape while the menu is open
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const isActive = (item) => {
    if (item.to.includes('#')) return false
    return item.end ? pathname === item.to && !hash : pathname.startsWith(item.to)
  }

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="nav__bar container">
        <Logo />

        <nav className="nav__links" aria-label="Main">
          {NAV.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              className={`navlink${isActive(item) ? ' navlink-on' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Link className="btn btn-k nav__cta" to="/contact">
          Get a free quote
        </Link>

        <button
          type="button"
          className="nav__toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className="nav__sheet" id="mobile-menu">
        <nav className="nav__sheet-inner container" aria-label="Mobile">
          {NAV.map((item, i) => (
            <NavLink
              key={item.label}
              to={item.to}
              className={`nav__sheet-link${isActive(item) ? ' is-on' : ''}`}
              style={{ '--i': i }}
            >
              <span>{item.label}</span>
              <small>0{i + 1}</small>
            </NavLink>
          ))}
          <Link className="btn btn-o nav__sheet-cta" to="/contact" style={{ '--i': NAV.length }}>
            Get a free quote
          </Link>
        </nav>
      </div>
    </header>
  )
}
