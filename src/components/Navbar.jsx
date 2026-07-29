import { useState, useEffect } from 'react'

const links = [
  { label: 'About',      href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Contact',    href: '#contact' },
]

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)
  const [dark, setDark] = useState(
    () => !window.matchMedia('(prefers-color-scheme: light)').matches
  )

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
  }, [dark])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="container navbar-inner">
          <a href="#" className="navbar-logo">yashwanth<span>.</span></a>

          {/* Desktop links */}
          <ul className="navbar-links">
            {links.map(l => (
              <li key={l.label}><a href={l.href}>{l.label}</a></li>
            ))}
            <li><a href="#contact" className="nav-hire">Hire Me</a></li>
          </ul>

          {/* Right side controls — always visible */}
          <div className="navbar-controls">
            <button
              className="theme-toggle"
              onClick={() => setDark(d => !d)}
              aria-label="Toggle theme"
            >
              {dark ? '☀' : '☾'}
            </button>
            <button
              className="hamburger"
              onClick={() => setMenuOpen(o => !o)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="mobile-menu">
          {links.map(l => (
            <a key={l.label} href={l.href} onClick={closeMenu}>{l.label}</a>
          ))}
          <a href="#contact" className="mobile-hire" onClick={closeMenu}>Hire Me</a>
        </div>
      )}
    </>
  )
}
