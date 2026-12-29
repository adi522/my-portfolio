import { FiCode, FiLayers, FiZap } from "react-icons/fi";

const cards = [
  {
    Icon: FiCode,
    title: "Frontend craft",
    body: "React, Tailwind, and modern JS — I write components that are responsive, accessible, and easy to maintain.",
  },
  {
    Icon: FiLayers,
    title: "Full-stack reach",
    body: "Comfortable across the stack — Express, MongoDB, REST integrations, role-based auth, and dashboard UIs.",
  },
  {
    Icon: FiZap,
    title: "Performance focus",
    body: "I care about load time, bundle size, and the small interactions that make a product feel fast.",
  },
];

export default function About() {
  return (
    <section id="about" className="section">
      <p className="section-title">About</p>
      <h2 className="section-heading">A short version of who I am.</h2>
      <p className="section-kicker">
        I&apos;m a software engineer based in Pune, currently shipping enterprise
        web work at Binated INC. I like turning fuzzy requirements into clean
        interfaces and writing code that&apos;s pleasant to come back to.
      </p>

      <div className="about-grid">
        {cards.map(({ Icon, title, body }) => (
          <div key={title} className="about-card">
            <span className="about-icon">
              <Icon size={18} />
            </span>
            <h3>{title}</h3>
            <p>{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
