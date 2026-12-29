import {
  FiArrowRight,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";
import { personal } from "../data/portfolio";

const items = [
  { Icon: FiMail, label: "Email", value: personal.email, href: `mailto:${personal.email}` },
  { Icon: FiPhone, label: "Phone", value: personal.phone, href: `tel:${personal.phone.replace(/\s/g, "")}` },
  { Icon: FiGithub, label: "GitHub", value: "github.com/adi522", href: personal.github },
  { Icon: FiLinkedin, label: "LinkedIn", value: "aditya-nagmal-", href: personal.linkedin },
  { Icon: FiMapPin, label: "Location", value: personal.location },
];

export default function Contact() {
  return (
    <section id="contact" className="section">
      <p className="section-title">Contact</p>
      <h2 className="section-heading">Let&apos;s build something.</h2>
      <p className="section-kicker">
        Open to software engineer and full-stack roles, freelance, or interesting
        collaborations. The fastest way to reach me is email.
      </p>

      <div className="contact-grid">
        <div className="contact-card">
          <h3>Get in touch</h3>
          <p>Drop a line — I usually reply within a day.</p>
          <a href={`mailto:${personal.email}`} className="btn btn-primary">
            Say hello <FiArrowRight />
          </a>
        </div>

        <ul className="contact-list contact-card" style={{ padding: 0, overflow: "hidden" }}>
          {items.map(({ Icon, label, value, href }) => {
            const content = (
              <>
                <span className="contact-icon">
                  <Icon size={14} />
                </span>
                <div style={{ minWidth: 0 }}>
                  <p className="contact-label">{label}</p>
                  <p className="contact-value">{value}</p>
                </div>
              </>
            );
            return (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                  >
                    {content}
                  </a>
                ) : (
                  <div>{content}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
