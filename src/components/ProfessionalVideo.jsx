import { motion } from "framer-motion";
import { HiOutlinePlayCircle } from "react-icons/hi2";
import portfolioVideo from "../Video/sajeel video.mp4";

export default function ProfessionalVideo() {
  return (
    <section
      id="video"
      className="relative py-24 md:py-32 bg-surface/40 border-y border-line overflow-hidden"
    >
      <div className="absolute inset-0 grid-lines opacity-25 pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-[0.78fr_1.22fr] gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65 }}
          >
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-gold border border-gold/30 rounded-full px-4 py-1.5 mb-7">
              <HiOutlinePlayCircle className="text-base" />
              Professional intro
            </div>

            <h2 className="font-display text-4xl md:text-5xl leading-tight text-paper">
              A closer look at the way I build digital experiences.
            </h2>

            <p className="mt-6 text-muted text-base md:text-lg leading-relaxed max-w-xl">
              Watch the short introduction and get a feel for the strategy,
              design sense, and development quality behind every project.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 max-w-md">
              <div className="border border-line bg-ink/45 px-5 py-4 rounded-lg">
                <p className="font-display text-2xl text-gold">Fast</p>
                <p className="text-xs text-muted mt-1">Modern builds</p>
              </div>
              <div className="border border-line bg-ink/45 px-5 py-4 rounded-lg">
                <p className="font-display text-2xl text-gold">Clean</p>
                <p className="text-xs text-muted mt-1">Responsive UI</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="relative"
          >
            <div className="absolute -inset-3 border border-gold/25 rounded-[1.75rem] pointer-events-none" />
            <div className="relative overflow-hidden rounded-[1.35rem] border border-line bg-ink shadow-gold">
              <video
                className="w-full aspect-video object-cover bg-ink"
                controls
                playsInline
                preload="metadata"
              >
                <source src={portfolioVideo} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
