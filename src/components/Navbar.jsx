import { useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="container nav-container">
        <div className="logo">MyPortfolio</div>
        <nav>
          <ul className={`nav-links ${open ? 'show' : ''}`}>
            {['home','about','projects','skills','contact'].map(s => (
              <li key={s}><a href={`#${s}`} className="cursor-target" onClick={() => setOpen(false)}>{s.charAt(0).toUpperCase()+s.slice(1)}</a></li>
            ))}
          </ul>
          <div className="menu-toggle" onClick={() => setOpen(!open)}>☰</div>
        </nav>
      </div>
    </header>
  )
}
