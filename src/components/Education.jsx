import { motion } from "framer-motion";
import { FiBookOpen, FiMapPin } from "react-icons/fi";
import Section from "./Section";
import { education } from "../data/portfolio";

export default function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Where I studied.">
      <div className="grid gap-5 md:grid-cols-2">
        {education.map((e, i) => (
          <motion.div
            key={e.school}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: i * 0.05 }}
            className="card"
          >
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
              <FiBookOpen size={18} />
            </div>
            <h3 className="text-base font-semibold">{e.school}</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {e.degree}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
              <span>{e.period}</span>
              <span className="inline-flex items-center gap-1.5">
                <FiMapPin size={12} /> {e.location}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
