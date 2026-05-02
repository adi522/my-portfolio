import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { personal } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800">
      <div className="container-x flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} {personal.name}. Built with React,
          Tailwind, and Framer Motion.
        </p>
        <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
          <a
            href={personal.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="transition-colors hover:text-brand"
          >
            <FiGithub size={16} />
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="transition-colors hover:text-brand"
          >
            <FiLinkedin size={16} />
          </a>
          <a
            href={`mailto:${personal.email}`}
            aria-label="Email"
            className="transition-colors hover:text-brand"
          >
            <FiMail size={16} />
          </a>
          <a
            href="#top"
            aria-label="Back to top"
            className="ml-2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 transition-colors hover:border-brand hover:text-brand dark:border-slate-800"
          >
            <FiArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
