import { motion } from "framer-motion";
import { FiBriefcase, FiMapPin } from "react-icons/fi";
import Section from "./Section";
import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Where I've worked."
    >
      <ol className="relative border-l border-slate-200 dark:border-slate-800 ml-3 space-y-8">
        {experience.map((job, i) => (
          <motion.li
            key={job.company}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="ml-6"
          >
            <span className="absolute -left-[11px] flex h-5 w-5 items-center justify-center rounded-full bg-brand text-white">
              <FiBriefcase size={11} />
            </span>
            <div className="card">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold">
                  {job.role} ·{" "}
                  <span className="text-brand">{job.company}</span>
                </h3>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {job.period}
                </span>
              </div>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                <FiMapPin size={12} /> {job.location}
              </p>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {job.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}
