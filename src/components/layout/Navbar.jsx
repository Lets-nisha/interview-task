import { useState } from "react";
import { Menu, X } from "lucide-react";
import imgld from "./img/lg.png";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header>
      <nav aria-label="Primary Navigation">
        <div className="right">
          <img src={imgld} alt="Brand logo" />
          <span className="Online" aria-hidden="true" />
          <span>SYSTEM ONLINE</span>
        </div>

        <div className={`left ${menuOpen ? "left--open" : ""}`}>
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <a href="#contact" className="left-2">
            START A PROJECT
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;