import { useState, useEffect } from 'react'

const links = [
  { label: 'About',      href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Contact',    href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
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

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#" className="navbar-logo">
          yashwanth<span>.</span>
        </a>
        <ul className="navbar-links">
          {links.map(l => (
            <li key={l.label}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
          <li>
            <button
              className="theme-toggle"
              onClick={() => setDark(d => !d)}
              aria-label="Toggle theme"
            >
              {dark ? '☀' : '☾'}
            </button>
          </li>
          <li>
            <a href="#contact" className="nav-hire">
              Hire Me
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}
