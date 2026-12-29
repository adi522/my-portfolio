import { useEffect, useRef } from "react";
import {
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
} from "react-icons/fi";
import { personal } from "../data/portfolio";

function useHeroScene(canvasRef, heroRef) {
  useEffect(() => {
    let dispose = null;
    let cancelled = false;

    import("../heroScene.js")
      .then(({ createHeroScene }) => {
        if (cancelled) return;
        dispose = createHeroScene(canvasRef.current, heroRef.current);
      })
      .catch(() => {
        if (canvasRef.current) canvasRef.current.style.display = "none";
      });

    return () => {
      cancelled = true;
      if (dispose) dispose();
    };
  }, [canvasRef, heroRef]);
}

export default function Hero() {
  const canvasRef = useRef(null);
  const heroRef = useRef(null);
  useHeroScene(canvasRef, heroRef);

  return (
    <section id="hero" className="hero" ref={heroRef}>
      <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />

      <div className="hero-inner" id="top">
        <p className="eyebrow-pill">
          <span className="dot" /> Available for new opportunities
        </p>

        <h1 className="hero-title">
          Hi, I&apos;m Aditya.
          <br />
          <em>I build web that works.</em>
        </h1>

        <p className="hero-lede">{personal.bio}</p>

        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            View my work
          </a>
          <a
            href={personal.resume}
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost"
          >
            <FiDownload /> Download Resume
          </a>
        </div>

        <ul className="hero-meta">
          <li>
            <FiMapPin /> {personal.location}
          </li>
          <li>
            <a href={`mailto:${personal.email}`}>
              <FiMail /> {personal.email}
            </a>
          </li>
          <li>
            <a href={personal.github} target="_blank" rel="noreferrer">
              <FiGithub /> GitHub
            </a>
          </li>
          <li>
            <a href={personal.linkedin} target="_blank" rel="noreferrer">
              <FiLinkedin /> LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
