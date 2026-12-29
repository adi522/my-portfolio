import { FiExternalLink, FiGithub, FiStar } from "react-icons/fi";
import { projects } from "../data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <p className="section-title">Projects</p>
      <h2 className="section-heading">Things I&apos;ve built.</h2>
      <p className="section-kicker">
        A mix of personal and learning projects — all open-source on GitHub.
      </p>

      <div className="project-grid">
        {projects.map((p) => (
          <article key={p.title} className="card">
            <div className="card-head">
              <h3>
                {p.title}
                {p.featured && (
                  <span className="badge">
                    <FiStar size={10} /> Featured
                  </span>
                )}
              </h3>
              <div className="links" style={{ marginTop: 0 }}>
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noreferrer" aria-label={`${p.title} repo`}>
                    <FiGithub size={16} />
                  </a>
                )}
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer" aria-label={`${p.title} live`}>
                    <FiExternalLink size={16} />
                  </a>
                )}
              </div>
            </div>

            <p>{p.description}</p>

            <div className="chips">
              {p.tech.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>

            {(p.live || p.repo) && (
              <div className="links">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer">
                    Live
                  </a>
                )}
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noreferrer">
                    Code
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
