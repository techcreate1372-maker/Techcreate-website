import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
const links = [
  ["Home", "/"], ["About", "/about"], ["Services", "/services"],
  ["Portfolio", "/portfolio"], ["Team", "/team"], ["Why Us", "/why-us"], ["Contact", "/contact"]
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);
  return (
    <header className="nav-wrap">
      <nav className="container nav">
          <Link className="brand" to="/" onClick={closeMenu}>
          <img
          src="/techcreate-logo.png"
          alt="TechCreate Logo"
          className="brand-logo"
          />
        </Link>
        <div className="desktop-links">
          {links.map(([label, path]) => <NavLink key={path} to={path} end={path === "/"}>{label}</NavLink>)}
        </div>
        <Link className="btn btn-small nav-cta" to="/contact">Get Started <span>↗</span></Link>
        <button className="mobile-toggle" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && <div className="mobile-menu">
        {links.map(([label, path]) => <NavLink key={path} to={path} end={path === "/"} onClick={closeMenu}>{label}</NavLink>)}
        <Link to="/contact" onClick={closeMenu}>Get Started ↗</Link>
      </div>}
    </header>
  );
}
