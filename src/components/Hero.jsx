import { motion } from "framer-motion";
import { HiOutlineArrowDown, HiOutlineArrowUpRight } from "react-icons/hi2";
import heroPhoto from "../assets/hero-photo.jpg";

const stats = [
  { value: "6+", label: "Live client projects" },
  { value: "3", label: "Countries served" },
  { value: "100%", label: "Responsive builds" },
];

export default function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-20 md:pt-44 md:pb-28 grid-lines bg-noise overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/95 to-ink pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 md:px-10 grid md:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-gold border border-gold/30 rounded-full px-4 py-1.5 mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulseGlow" />
            Available for new projects
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-[2.6rem] leading-[1.05] md:text-6xl lg:text-[4.2rem] font-medium text-paper"
          >
            I build websites that turn <span className="italic text-gold">visitors</span> into clients.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="mt-6 text-muted text-base md:text-lg max-w-lg leading-relaxed"
          >
            Full-stack web developer crafting fast, animated, fully responsive
            websites for small businesses and brands — from first sketch to
            deployment.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#work"
              className="inline-flex items-center gap-2 bg-gold text-ink font-mono text-sm uppercase tracking-widest px-6 py-3.5 rounded-full hover:bg-gold-light transition-colors"
            >
              View the work
              <HiOutlineArrowDown />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-line text-paper font-mono text-sm uppercase tracking-widest px-6 py-3.5 rounded-full hover:border-gold hover:text-gold transition-colors"
            >
              Hire me
              <HiOutlineArrowUpRight />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-14 grid grid-cols-3 gap-6 max-w-md border-t border-line pt-8"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-2xl md:text-3xl text-gold">{s.value}</div>
                <div className="text-xs text-muted mt-1 leading-snug">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto max-w-sm"
        >
          <div className="absolute -inset-4 border border-gold/25 rounded-[2rem] pointer-events-none" />
          <div className="relative rounded-[1.75rem] overflow-hidden shadow-gold">
            {/* To add your own intro video:
                1. Drop your video file into src/assets/ (e.g. src/assets/intro-video.mp4)
                2. Import it at the top of this file: import introVideo from "../assets/intro-video.mp4";
                3. Replace the src on the <source> tag below with {introVideo} */}
            <video
              className="w-full h-[420px] md:h-[520px] object-cover"
              controls
              playsInline
              preload="metadata"
              poster={heroPhoto}
            >
              <source src="/your-video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent pointer-events-none" />

            {/* Contact Us button, corner of the video */}
            <a
              href="#contact"
              className="absolute bottom-4 right-4 inline-flex items-center gap-2 bg-gold text-ink font-mono text-xs uppercase tracking-widest px-4 py-2.5 rounded-full shadow-lg hover:bg-gold-light transition-colors z-10"
            >
              Contact Us
              <HiOutlineArrowUpRight />
            </a>
          </div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-8 bottom-10 bg-surface border border-line rounded-2xl px-5 py-4 shadow-2xl hidden sm:block"
          >
            <p className="font-mono text-[0.65rem] uppercase tracking-widest text-muted">Currently building for</p>
            <p className="font-display text-lg text-paper mt-1">PK · UAE clients</p>
          </motion.div>

          <div className="absolute -top-6 -right-4 w-24 h-24 rounded-full border-2 border-gold/70 flex items-center justify-center rotate-[-8deg] animate-float bg-ink/60 backdrop-blur-sm">
            <span className="font-mono text-[0.55rem] uppercase tracking-[0.15em] text-gold text-center leading-tight">
              Hire<br />Ready
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
