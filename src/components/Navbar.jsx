import { Link, NavLink } from 'react-router-dom'
import { FiMenu } from 'react-icons/fi'
import { useState } from 'react'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/blog', label: 'Blog' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="navbar">
      <Link className="brand" to="/">
        AURA.<span>MAGAZINE</span>
      </Link>
      <button className="menu-button" onClick={() => setMenuOpen((prev) => !prev)}>
        <FiMenu />
      </button>
      <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {navLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => (isActive ? 'active' : '')}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

export default Navbar
