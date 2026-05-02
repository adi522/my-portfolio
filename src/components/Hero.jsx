import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
} from "react-icons/fi";
import { personal } from "../data/portfolio";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.35] dark:opacity-[0.25]"
        style={{
          backgroundImage:
            "radial-gradient(600px circle at 20% 20%, rgba(99,102,241,0.15), transparent 40%), radial-gradient(500px circle at 80% 30%, rgba(168,85,247,0.12), transparent 40%)",
        }}
      />

      <div className="container-x">
        <motion.div
          {...fade(0)}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/60 px-4 py-1.5 text-xs font-medium text-slate-600 backdrop-blur dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-300"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          Available for new opportunities
        </motion.div>

        <motion.h1
          {...fade(0.05)}
          className="mt-6 text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05]"
        >
          Hi, I'm <span className="text-brand">{personal.name.split(" ")[0]}</span>.
          <br />
          <span className="text-slate-600 dark:text-slate-400">
            I build web that works.
          </span>
        </motion.h1>

        <motion.p
          {...fade(0.1)}
          className="mt-6 max-w-2xl text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed"
        >
          {personal.bio}
        </motion.p>

        <motion.div
          {...fade(0.15)}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <a href="#projects" className="btn-primary">
            View my work <FiArrowRight />
          </a>
          <a
            href={personal.resume}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost"
          >
            <FiDownload /> Download Resume
          </a>
        </motion.div>

        <motion.div
          {...fade(0.2)}
          className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500 dark:text-slate-400"
        >
          <span className="inline-flex items-center gap-2">
            <FiMapPin /> {personal.location}
          </span>
          <a
            href={`mailto:${personal.email}`}
            className="inline-flex items-center gap-2 transition-colors hover:text-brand"
          >
            <FiMail /> {personal.email}
          </a>
          <a
            href={personal.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-brand"
          >
            <FiGithub /> GitHub
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-brand"
          >
            <FiLinkedin /> LinkedIn
          </a>
        </motion.div>
      </div>
    </section>
  );
}
