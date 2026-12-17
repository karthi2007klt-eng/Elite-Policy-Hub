import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import logo from "../assets/images/logo.png";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/claims", label: "Claims" },
  { to: "/terms", label: "Terms" },
  { to: "/faq", label: "FAQ" },
  { to: "/privacy", label: "Privacy" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { dark, toggleDark } = useTheme();

  return (
    <header>
      <nav className="navbar">
        <div className="logo">
          <img src={logo} alt="Logo" />
          <span>ELITE POLICY HUB</span>
        </div>
        <button className="menu-toggle" aria-label="Toggle Menu" onClick={() => setMenuOpen((o) => !o)} type="button">
          &#9776;
        </button>
        <ul className={`nav-links${menuOpen ? " open" : ""}`}>
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} end={link.end} className={({ isActive }) => (isActive ? "active" : undefined)} onClick={() => setMenuOpen(false)}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <button id="darkToggle" className="icon-btn" title="Toggle dark mode" onClick={toggleDark} type="button">
            {dark ? "\u2600\ufe0f" : "\ud83c\udf19"}
          </button>
          <NavLink to="/login" className="btn secondary">Login</NavLink>
        </div>
      </nav>
    </header>
  );
}
