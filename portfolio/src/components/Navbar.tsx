import { useEffect, useState } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const [theme, setTheme] = useState<"light" | "dark">(
    () => (localStorage.getItem("ds-theme") as "light" | "dark") || "light",
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("ds-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <a href="#home" className="nav-logo">
        ds.
      </a>
      <div className="nav-right">
        <div
          id="nav-links"
          className={`nav-links ${menuOpen ? "open" : ""}`}
          onClick={closeMenu}
        >
          <a href="#projects" className="nav-link">
            Projets
          </a>
          <a href="#about" className="nav-link">
            Parcours
          </a>
          <a href="#contact" className="nav-link">
            Contact
          </a>
        </div>
        <button
          className="theme-btn"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? "◑" : "◐"} {theme === "dark" ? "Clair" : "Sombre"}
        </button>
        <a
          href={`${import.meta.env.BASE_URL}Daniel-Sosa-Merino.pdf`}
          download
          className="nav-cv"
        >
          ↓ <span className="cv-long">Télécharger le CV</span>
          <span className="cv-short">CV</span>
        </a>
        <button
          type="button"
          className="burger"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
