import { FiLock, FiTrendingUp } from "react-icons/fi";
import { enterpriseWork } from "../data/portfolio";

export default function EnterpriseWork() {
  return (
    <section id="enterprise" className="section">
      <p className="section-title">Professional Work</p>
      <h2 className="section-heading">Capabilities I&apos;ve shipped.</h2>
      <p className="section-kicker">
        Generalized representations of professional production work. Specific
        implementations, repos, and live links are kept private.
      </p>

      <div className="project-grid">
        {enterpriseWork.map((w) => (
          <article key={w.title} className="card">
            <div className="card-head">
              <h3>
                {w.title}
                <span className="badge badge-muted">
                  <FiLock size={10} /> Professional
                </span>
              </h3>
            </div>

            <p>{w.summary}</p>

            <div className="chips">
              {w.tech.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>

            {w.impact && (
              <p className="impact">
                <FiTrendingUp size={14} style={{ marginTop: 2, flexShrink: 0 }} />
                <span>{w.impact}</span>
              </p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
