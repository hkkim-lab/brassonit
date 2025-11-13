import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import '../styles/Header.css'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const toggleMenu = () => {
    setMenuOpen(!menuOpen)
  }

  const closeMenu = () => {
    setMenuOpen(false)
  }

  const isActive = (path) => {
    return location.pathname === path ? 'active' : ''
  }

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo" onClick={closeMenu}>
          <h1>BRASSONIT ENT</h1>
        </Link>

        <button className={`hamburger ${menuOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`nav ${menuOpen ? 'active' : ''}`}>
          <Link to="/company" className={isActive('/company')} onClick={closeMenu}>
            회사소개
          </Link>
          <Link to="/history" className={isActive('/history')} onClick={closeMenu}>
            회사이력
          </Link>
          <Link to="/casting" className={isActive('/casting')} onClick={closeMenu}>
            섭외대행
          </Link>
          <Link to="/contact" className={isActive('/contact')} onClick={closeMenu}>
            연락하기
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header
