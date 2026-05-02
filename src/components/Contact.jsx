import { motion } from "framer-motion";
import {
  FiMail,
  FiPhone,
  FiGithub,
  FiLinkedin,
  FiArrowRight,
  FiMapPin,
} from "react-icons/fi";
import Section from "./Section";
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
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build something."
      kicker="Open to junior/mid frontend and full-stack roles, freelance, or interesting collaborations. The fastest way to reach me is email."
    >
      <div className="grid gap-5 md:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="card md:col-span-3"
        >
          <h3 className="text-lg font-semibold">Get in touch</h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Drop a line — I usually reply within a day.
          </p>
          <a
            href={`mailto:${personal.email}`}
            className="btn-primary mt-6"
          >
            Say hello <FiArrowRight />
          </a>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="card md:col-span-2 divide-y divide-slate-200 dark:divide-slate-800 p-0 overflow-hidden"
        >
          {items.map(({ Icon, label, value, href }) => {
            const content = (
              <div className="flex items-center gap-3 px-5 py-3.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand/10 text-brand">
                  <Icon size={14} />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {label}
                  </p>
                  <p className="truncate text-sm font-medium">{value}</p>
                </div>
              </div>
            );
            return (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                    className="block transition-colors hover:bg-slate-50 dark:hover:bg-slate-900/60"
                  >
                    {content}
                  </a>
                ) : (
                  content
                )}
              </li>
            );
          })}
        </motion.ul>
      </div>
    </Section>
  );
}
