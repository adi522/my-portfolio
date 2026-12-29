import { useCallback, useEffect, useState } from "react";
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

  const closeDrawer = useCallback((fromHistory = false) => {
    setOpen(false);
    if (!fromHistory && window.history.state && window.history.state.navDrawer) {
      window.history.back();
    }
  }, []);

  const openDrawer = () => {
    setOpen(true);
    if (!(window.history.state && window.history.state.navDrawer)) {
      window.history.pushState({ navDrawer: true }, "");
    }
  };

  useEffect(() => {
    if (!open) return;
    const onPop = () => setOpen(false);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("popstate", onPop);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("popstate", onPop);
    };
  }, [open]);

  return (
    <>
      <header className={`nav${light ? " light" : ""}`}>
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
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-drawer"
          onClick={openDrawer}
        >
          <FiMenu />
        </button>
      </header>

      <div
        className={`drawer-backdrop${open ? " open" : ""}`}
        onClick={() => closeDrawer()}
        aria-hidden="true"
      />
      <aside
        id="mobile-drawer"
        className={`drawer${open ? " open" : ""}`}
        aria-hidden={!open}
      >
        <div className="drawer-head">
          <span className="nav-brand">
            Aditya<span>.</span>
          </span>
          <button
            type="button"
            className="drawer-close"
            aria-label="Close menu"
            onClick={() => closeDrawer()}
          >
            <FiX />
          </button>
        </div>

        <nav className="drawer-links">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => closeDrawer()}>
              {l.label}
            </a>
          ))}
        </nav>

        <a
          className="drawer-cta"
          href={personal.resume}
          target="_blank"
          rel="noreferrer"
        >
          Resume
        </a>
      </aside>
    </>
  );
}
