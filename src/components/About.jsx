import { motion } from "framer-motion";
import { FiCode, FiLayers, FiZap } from "react-icons/fi";
import Section from "./Section";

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
    <Section
      id="about"
      eyebrow="About"
      title="A short version of who I am."
      kicker="I'm a software engineer based in Pune, currently shipping enterprise web work at Binated INC. I like turning fuzzy requirements into clean interfaces and writing code that's pleasant to come back to."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map(({ Icon, title, body }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="card"
          >
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
              <Icon size={18} />
            </div>
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {body}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
