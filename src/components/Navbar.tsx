import { useState } from "react";
import { profile } from "../data/profile";

const links = [
  { href: "#about", label: "Sobre" },
  { href: "#experience", label: "Experiência" },
  { href: "#projects", label: "Projetos" },
  { href: "#skills", label: "Tecnologias" },
  { href: "#education", label: "Formação" },
  { href: "#contact", label: "Contato" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <nav className="navbar-inner container" aria-label="Navegação principal">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          Matheus Antunes Reis <span className="brand-dot">Dev</span>
        </a>

        <button
          type="button"
          className={`menu-toggle${open ? " active" : ""}`}
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Abrir menu</span>
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
        </button>

        <ul id="nav-menu" className={`nav-menu${open ? " open" : ""}`}>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              className="btn btn-nav"
              href={profile.cv}
              download="Curriculo-Matheus-Antunes-Reis.pdf"
            >
              Currículo
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}