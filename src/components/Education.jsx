import { FiBookOpen, FiMapPin } from "react-icons/fi";
import { education } from "../data/portfolio";

export default function Education() {
  return (
    <section id="education" className="section">
      <p className="section-title">Education</p>
      <h2 className="section-heading">Where I studied.</h2>

      <div style={{ display: "grid", gap: 16 }}>
        {education.map((e) => (
          <div key={e.school} className="edu">
            <span className="about-icon" style={{ marginBottom: 12 }}>
              <FiBookOpen size={18} />
            </span>
            <h3>{e.school}</h3>
            <p>{e.degree}</p>
            <div className="meta-row">
              <span>{e.period}</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <FiMapPin size={12} /> {e.location}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
