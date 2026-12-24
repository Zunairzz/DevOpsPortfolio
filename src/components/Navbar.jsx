import { useEffect, useRef, useState } from "react";
import { useTheme } from "../context/theme";
import { EMAIL_LINK } from "../data/contact";

const LINKS = [
  { id: "about", label: "About" },
  { id: "impact", label: "Impact" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "process", label: "Process" },
];
const MENU_LINKS = [...LINKS, { id: "contact", label: "Contact" }];
const SPY_IDS = MENU_LINKS.map((l) => l.id);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const menuButton = useRef(null);
  const { theme, toggleTheme } = useTheme();

  // Highlight the last linked section whose top has passed the middle of the
  // screen. Read from the scroll position, so it is right in both directions
  // and after a jump.
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const line = window.innerHeight * 0.45;
      const passed = SPY_IDS.filter((id) => document.getElementById(id)?.getBoundingClientRect().top <= line);
      setActive(passed.at(-1) ?? "");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setIsOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""} ${isOpen ? "menu-open" : ""}`}>
      <div className="container nav-inner">
        <a href="#hero" className="logo" onClick={close}>
          <span className="logo-mark" aria-hidden="true">ZS</span>
          <span className="logo-main">Zunair</span>
        </a>

        <ul className="nav-links">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} onClick={close} className={active === l.id ? "active" : ""} aria-current={active === l.id ? "location" : undefined}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button onClick={toggleTheme} className="icon-btn" aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
            <i className={`fas ${theme === "dark" ? "fa-sun" : "fa-moon"}`}></i>
          </button>
          <a {...EMAIL_LINK} className="btn btn-primary btn-sm nav-cta" onClick={close}>
            Let's talk
          </a>
          <button ref={menuButton} className="icon-btn hamburger" onClick={() => setIsOpen((o) => !o)} aria-label="Menu" aria-expanded={isOpen}>
            <i className={`fas ${isOpen ? "fa-xmark" : "fa-bars"}`}></i>
          </button>
        </div>
      </div>

      <div className="mobile-menu" aria-hidden={!isOpen}>
        {MENU_LINKS.map((l, i) => (
          <a key={l.id} href={`#${l.id}`} onClick={close} className={active === l.id ? "active" : ""} aria-current={active === l.id ? "location" : undefined} style={{ transitionDelay: isOpen ? `${80 + i * 40}ms` : "0ms" }}>
            {l.label}
          </a>
        ))}
        <a {...EMAIL_LINK} onClick={close} className="btn btn-primary" style={{ transitionDelay: isOpen ? "340ms" : "0ms" }}>
          Let's talk
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
