import { motion } from "framer-motion";

export default function Section({ id, eyebrow, title, kicker, children }) {
  return (
    <section id={id} className="section">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-10 max-w-2xl"
        >
          {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
          <h2 className="heading">{title}</h2>
          {kicker && (
            <p className="mt-3 text-slate-600 dark:text-slate-400 leading-relaxed">
              {kicker}
            </p>
          )}
        </motion.div>
        {children}
      </div>
    </section>
  );
}
