import { useState } from 'react'
<<<<<<< HEAD
import { Menu, X, Eye, Download } from 'lucide-react'
=======
import { Menu, X } from 'lucide-react'
>>>>>>> c55cbd87437bfb3075658b97221a8780ee2d5a75
import { nav, profile } from '../data/content'
import useScrolled from '../hooks/useScrolled'
import '../styles/navbar.css'

<<<<<<< HEAD
const RESUME_URL = '/resume.pdf'

=======
>>>>>>> c55cbd87437bfb3075658b97221a8780ee2d5a75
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
<<<<<<< HEAD

          <div className="nav-resume">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="resume-btn resume-btn--view"
              onClick={close}
            >
              <Eye size={16} aria-hidden="true" />
              <span>View</span>
            </a>
            <a
              href={RESUME_URL}
              download="Abhishek_Maurya_Resume.pdf"
              className="resume-btn resume-btn--download"
              onClick={close}
            >
              <Download size={16} aria-hidden="true" />
              <span>Resume</span>
            </a>
          </div>
=======
>>>>>>> c55cbd87437bfb3075658b97221a8780ee2d5a75
        </nav>
      </div>
    </header>
  )
<<<<<<< HEAD
}

=======
}
>>>>>>> c55cbd87437bfb3075658b97221a8780ee2d5a75
