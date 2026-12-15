import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav, profile } from '../data/content'
import useScrolled from '../hooks/useScrolled'
import '../styles/navbar.css'

export default function Navbar({ active }) {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled(20)
  const close = () => setOpen(false)

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="container navbar-inner">
        <a href="#home" className="brand" onClick={close} aria-label={`${profile.name}, back to top`}>
          <span className="brand-mark" aria-hidden="true">AM</span>
          <span className="brand-name">{profile.name}</span>
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav id="primary-nav" className="nav-links" aria-label="Primary">
          <ul>
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={close}
                  className={active === item.id ? 'is-active' : ''}
                  aria-current={active === item.id ? 'page' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}