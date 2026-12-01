import { useState } from 'react'

function Navbar() {
  const [open, setOpen] = useState(false)
  const closeMenu = () => setOpen(false)
  return <header className="navbar">
    <a className="brand" href="#home" onClick={closeMenu}>YB<span>.</span></a>
    <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}><span /><span /><span className="sr-only">Toggle navigation</span></button>
    <nav id="site-navigation" className={open ? 'open' : ''}><a href="#about" onClick={closeMenu}>About</a><a href="#skills" onClick={closeMenu}>Skills</a><a href="#projects" onClick={closeMenu}>Projects</a><a href="#resume" onClick={closeMenu}>Resume</a></nav>
    <a className="nav-contact" href="#contact">Let&apos;s connect <span>-&gt;</span></a>
  </header>
}
export default Navbar
