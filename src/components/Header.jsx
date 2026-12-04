import { useEffect, useState } from 'react'
import { restaurant } from '../content.js'

const links = [
  { href: '#story', label: 'About' },
  { href: '#menu', label: 'Menu' },
  { href: '#new', label: 'New' },
  { href: '#awards', label: 'Awards' },
  { href: '#contact', label: 'Contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header ${scrolled || open ? 'header--solid' : ''}`}>
      <a href="#top" className="brand" onClick={() => setOpen(false)}>
  {restaurant.logo && <img src={restaurant.logo} alt="" className="brand__logo" />}
  {restaurant.name}
</a>
      <button
        className="nav-toggle"
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span />
        <span />
      </button>
      <nav className={`nav ${open ? 'nav--open' : ''}`}>
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a href="#book" className="btn btn--small" onClick={() => setOpen(false)}>
          Book a table
        </a>
      </nav>
    </header>
  )
}
