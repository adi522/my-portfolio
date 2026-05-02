import { motion } from "framer-motion";
import Section from "./Section";
import { skillGroups } from "../data/portfolio";

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="The tools I reach for."
      kicker="A working stack I've used across personal projects and production work — grouped by where it fits."
    >
      <div className="space-y-10">
        {skillGroups.map((group, gi) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: gi * 0.05 }}
          >
            <div className="mb-4 flex items-center gap-3">
              <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-700 dark:text-slate-200">
                {group.category}
              </h3>
              <span className="h-px flex-1 bg-gradient-to-r from-slate-200 to-transparent dark:from-slate-800" />
              <span className="text-xs text-slate-400 dark:text-slate-500">
                {group.items.length}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {group.items.map(({ name, Icon, color }, i) => (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: i * 0.025 }}
                  whileHover={{ y: -3 }}
                  className="card flex flex-col items-center justify-center gap-2 py-5 text-center"
                >
                  <Icon
                    size={26}
                    style={{ color }}
                    className="dark:drop-shadow"
                  />
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    {name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
