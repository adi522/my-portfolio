import { motion } from "framer-motion";
import { FiLock, FiTrendingUp } from "react-icons/fi";
import Section from "./Section";
import { enterpriseWork } from "../data/portfolio";

export default function EnterpriseWork() {
  return (
    <Section
      id="enterprise"
      eyebrow="Professional Work"
      title="Capabilities I've shipped."
      kicker="Generalized representations of professional production work. Specific implementations, repos, and live links are kept private."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {enterpriseWork.map((w, i) => (
          <motion.div
            key={w.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: i * 0.05 }}
            className="card flex flex-col"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-base font-semibold leading-snug">
                {w.title}
              </h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                <FiLock size={10} /> Professional
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {w.summary}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {w.tech.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>

            {w.impact && (
              <p className="mt-4 inline-flex items-start gap-2 text-xs text-emerald-700 dark:text-emerald-400">
                <FiTrendingUp size={14} className="mt-0.5 shrink-0" />
                <span>{w.impact}</span>
              </p>
            )}
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
