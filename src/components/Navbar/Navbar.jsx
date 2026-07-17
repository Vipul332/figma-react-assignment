import { useState } from 'react'
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi'
import Button from '../Button/Button.jsx'
import useScrolled from '../../hooks/useScrolled.js'
import useBodyScrollLock from '../../hooks/useBodyScrollLock.js'
import styles from './Navbar.module.css'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Studio', href: '#studio' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
  { label: 'FAQs', href: '#faqs' },
]

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const isScrolled = useScrolled(8)
  useBodyScrollLock(isOpen)

  return (
    <header className={[styles.header, isScrolled ? styles.scrolled : ''].join(' ')}>
      <div className={[styles.bar, 'container'].join(' ')}>
        <a href="#home" className={styles.logo} aria-label="Elementum home">
          Elementum
        </a>

        <nav className={styles.desktopNav} aria-label="Primary">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <Button href="#contact" variant="primary" size="sm" className={styles.desktopCta}>
            Get in touch
          </Button>
          <button
            type="button"
            className={styles.menuToggle}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {isOpen ? <HiOutlineX size={26} /> : <HiOutlineMenu size={26} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={[styles.mobileMenu, isOpen ? styles.mobileMenuOpen : ''].join(' ')}
      >
        <nav aria-label="Mobile">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setIsOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <Button href="#contact" variant="primary" size="lg" onClick={() => setIsOpen(false)}>
          Get in touch
        </Button>
      </div>
    </header>
  )
}

export default Navbar
