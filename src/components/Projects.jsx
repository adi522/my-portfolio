import { motion } from "framer-motion";
import { FiExternalLink, FiGithub, FiStar } from "react-icons/fi";
import Section from "./Section";
import { projects } from "../data/portfolio";

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Things I've built."
      kicker="A mix of personal and learning projects — all open-source on GitHub."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: i * 0.05 }}
            className="card flex flex-col"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                {p.title}
                {p.featured && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                    <FiStar size={10} /> Featured
                  </span>
                )}
              </h3>
              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                {p.repo && (
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${p.title} repo`}
                    className="transition-colors hover:text-brand"
                  >
                    <FiGithub size={16} />
                  </a>
                )}
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${p.title} live`}
                    className="transition-colors hover:text-brand"
                  >
                    <FiExternalLink size={16} />
                  </a>
                )}
              </div>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {p.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {p.tech.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>

            {(p.live || p.repo) && (
              <div className="mt-5 flex items-center gap-4 text-sm font-medium">
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-brand transition-opacity hover:opacity-80"
                  >
                    Live <FiExternalLink size={14} />
                  </a>
                )}
                {p.repo && (
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-slate-600 transition-colors hover:text-brand dark:text-slate-300"
                  >
                    Code <FiGithub size={14} />
                  </a>
                )}
              </div>
            )}
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
