import { skillGroups } from "../data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <p className="section-title">Skills</p>
      <h2 className="section-heading">The tools I reach for.</h2>
      <p className="section-kicker">
        A working stack I&apos;ve used across personal projects and production
        work — grouped by where it fits.
      </p>

      <div className="skill-groups">
        {skillGroups.map((group) => (
          <div key={group.category}>
            <div className="skill-group-head">
              <h3>{group.category}</h3>
              <span className="skill-rule" />
              <span className="skill-count">{group.items.length}</span>
            </div>
            <div className="skill-grid">
              {group.items.map(({ name, Icon, color }) => (
                <div key={name} className="skill-tile">
                  <Icon size={24} style={{ color }} />
                  <span>{name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
