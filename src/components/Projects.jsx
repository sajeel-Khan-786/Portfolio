import { motion } from "framer-motion";
import { HiOutlineArrowUpRight } from "react-icons/hi2";
import projects from "../data/projects";

export default function Projects() {
  return (
    <section id="work" className="py-24 md:py-32 bg-surface/40 border-y border-line">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold mb-4">Selected Work</p>
            <h2 className="font-display text-3xl md:text-[2.75rem] leading-tight text-paper max-w-xl">
              Case files from recent client builds.
            </h2>
          </div>
          <p className="text-muted max-w-sm text-sm leading-relaxed">
            Six live projects, six different industries. Each one was designed,
            built, and shipped end-to-end — click through to see them running
            in production.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.a
              key={p.id}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative bg-surface border border-line rounded-2xl p-7 md:p-8 overflow-hidden transition-colors hover:border-gold/60"
            >
              <div className="absolute top-0 right-0 w-28 h-28 bg-gold/5 rounded-full blur-2xl group-hover:bg-gold/15 transition-colors" />

              <div className="flex items-start justify-between relative">
                <span className="font-mono text-xs text-muted">CASE №{p.id}</span>
                <span className="w-9 h-9 rounded-full border border-line flex items-center justify-center text-muted group-hover:border-gold group-hover:text-gold group-hover:rotate-45 transition-all duration-300">
                  <HiOutlineArrowUpRight size={16} />
                </span>
              </div>

              <h3 className="font-display text-2xl md:text-[1.7rem] text-paper mt-5">{p.name}</h3>
              <p className="font-mono text-[0.7rem] uppercase tracking-widest text-gold mt-1.5">{p.category}</p>

              <p className="text-muted text-sm leading-relaxed mt-4 max-w-md">{p.desc}</p>

              <div className="flex flex-wrap gap-2 mt-6">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[0.65rem] font-mono uppercase tracking-wider border border-line rounded-full px-3 py-1 text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-line flex items-center justify-between">
                <span className="text-xs font-mono text-muted truncate">{p.url.replace(/^https?:\/\//, "")}</span>
                <span className="text-xs font-mono text-gold opacity-0 group-hover:opacity-100 transition-opacity">
                  Visit live site →
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
