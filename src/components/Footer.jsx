import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { personal } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p style={{ margin: 0 }}>
          © {new Date().getFullYear()} {personal.name}. Built with React,
          Tailwind, and Framer Motion.
        </p>
        <div className="footer-icons">
          <a href={personal.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <FiGithub size={16} />
          </a>
          <a href={personal.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FiLinkedin size={16} />
          </a>
          <a href={`mailto:${personal.email}`} aria-label="Email">
            <FiMail size={16} />
          </a>
          <a href="#top" aria-label="Back to top" className="to-top">
            <FiArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
