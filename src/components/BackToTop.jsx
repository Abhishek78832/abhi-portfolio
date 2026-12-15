import { ArrowUp } from 'lucide-react'
import useScrolled from '../hooks/useScrolled'

export default function BackToTop() {
  const visible = useScrolled(700)
  return (
    <a href="#home" className={`back-to-top ${visible ? 'is-visible' : ''}`} aria-label="Back to top" tabIndex={visible ? 0 : -1}>
      <ArrowUp size={20} aria-hidden="true" />
    </a>
  )
}
