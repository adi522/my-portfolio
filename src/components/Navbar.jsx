import { useEffect, useRef, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { personal } from "../data/portfolio";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Work", href: "#enterprise" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [light, setLight] = useState(false);
  const [open, setOpen] = useState(false);
  const sentinel = useRef(null);

  useEffect(() => {
    const target = document.getElementById("hero");
    if (!target) return;
    const io = new IntersectionObserver(
      ([entry]) => setLight(!entry.isIntersecting),
      { rootMargin: "-64px 0px 0px 0px" }
    );
    io.observe(target);
    return () => io.disconnect();
  }, []);

  return (
    <header className={`nav${light ? " light" : ""}`} ref={sentinel}>
      <a href="#top" className="nav-brand">
        Aditya<span>.</span>
      </a>

      <nav className="nav-links">
        {links.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>

      <a
        className="nav-cta"
        href={personal.resume}
        target="_blank"
        rel="noreferrer"
      >
        Resume
      </a>

      <button
        type="button"
        className="nav-toggle"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <FiX /> : <FiMenu />}
      </button>

      {open && (
        <nav className="nav-mobile" style={{ flexBasis: "100%" }}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
