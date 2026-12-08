import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Wordmark } from "./LionMark";

const links = [
  { title: "About", id: "about" },
  { title: "Services", id: "services" },
  { title: "Work", id: "work" },
  { title: "Experience", id: "experience" },
];

export function Navbar({ onContact }: { onContact: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    const update = () => {
      const index = [...links]
        .reverse()
        .find(
          ({ id }) =>
            (document.getElementById(id)?.getBoundingClientRect().top ??
              Infinity) <= 140,
        );
      setActive(index?.id ?? "");
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("keydown", escape);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <header className="site-header">
      <div className="page-width header-line">
        <a
          className="brand-link"
          href="#top"
          aria-label="Lions Den Digital home"
          onClick={() => setMenuOpen(false)}
        >
          <Wordmark />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <a
              key={link.id}
              className={active === link.id ? "is-current" : ""}
              href={`#${link.id}`}
              aria-current={active === link.id ? "location" : undefined}
            >
              {link.title}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button
            className="header-contact"
            onClick={() => {
              setMenuOpen(false);
              onContact();
            }}
          >
            Let's talk <ArrowUpRight size={15} />
          </button>
          <button
            className="mobile-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav
          className="mobile-nav"
          id="mobile-nav"
          aria-label="Mobile navigation"
        >
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setMenuOpen(false)}
            >
              {link.title}
              <ArrowUpRight size={16} />
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
