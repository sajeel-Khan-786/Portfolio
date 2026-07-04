import { motion } from "framer-motion";
import aboutPhoto from "../assets/about-photo.jpg";

const skills = [
  "React & Next.js", "JavaScript / TypeScript", "Tailwind CSS", "Node.js & Express",
  "REST & API Integration", "MongoDB / SQL", "Framer Motion", "Git & Deployment",
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-ink">
      <div className="max-w-6xl mx-auto px-6 md:px-10 grid md:grid-cols-[0.85fr_1.15fr] gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="rounded-2xl overflow-hidden border border-line">
            <img
              src={aboutPhoto}
              alt="M. Sajeel Khan working at his desk"
              className="w-full h-[380px] md:h-[460px] object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-gold text-ink rounded-2xl px-6 py-4 shadow-gold hidden sm:block">
            <p className="font-display text-2xl leading-none">02+</p>
            <p className="font-mono text-[0.6rem] uppercase tracking-widest mt-1">Years building for clients</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold mb-4">About</p>
          <h2 className="font-display text-3xl md:text-[2.75rem] leading-tight text-paper">
            Websites built with care, shipped with speed.
          </h2>
          <p className="mt-6 text-muted leading-relaxed max-w-xl">
            I'm Sajeel — a full-stack web developer who partners directly with
            business owners to design and build websites that look sharp and
            actually convert. Every project starts with the same question:
            what does this business need visitors to do? Everything after
            that — layout, motion, copy, code — is built around the answer.
          </p>
          <p className="mt-4 text-muted leading-relaxed max-w-xl">
            From e-commerce storefronts to booking platforms and service
            sites, I handle the full stack: design, front-end build,
            responsiveness, and deployment — so you get a finished product,
            not just a template.
          </p>

          <div className="mt-9 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {skills.map((s) => (
              <div
                key={s}
                className="border border-line rounded-xl px-4 py-3 text-xs font-mono text-paper/90 text-center hover:border-gold/60 hover:text-gold transition-colors"
              >
                {s}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
