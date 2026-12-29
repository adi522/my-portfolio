import { FiMapPin } from "react-icons/fi";
import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <p className="section-title">Experience</p>
      <h2 className="section-heading">Where I&apos;ve worked.</h2>

      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.company} className="job">
            <div className="job-head">
              <h3>
                {job.role} <span>· {job.company}</span>
              </h3>
              <span className="when">{job.period}</span>
            </div>
            <p className="where">
              <FiMapPin size={12} /> {job.location}
            </p>
            <ul>
              {job.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
