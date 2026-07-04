import { motion } from "framer-motion";

const steps = [
  {
    n: "01",
    title: "Discover",
    text: "We talk through your business, your customers, and what the site needs to achieve — no templates until this is clear.",
  },
  {
    n: "02",
    title: "Design",
    text: "Layout, typography, and color are chosen deliberately for your brand — you review and approve before any code is written.",
  },
  {
    n: "03",
    title: "Develop",
    text: "I build the full site in React — animated, responsive, and optimized for real devices, not just a desktop preview.",
  },
  {
    n: "04",
    title: "Deploy",
    text: "The finished site goes live on your domain, with a walkthrough so you're never stuck wondering how something works.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 md:py-32 bg-ink">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold mb-4">How we work</p>
          <h2 className="font-display text-3xl md:text-[2.75rem] leading-tight text-paper max-w-xl">
            Four steps from idea to live website.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          <div className="hidden md:block absolute top-6 left-0 right-0 h-px bg-line" />
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative"
            >
              <div className="w-12 h-12 rounded-full bg-surface border border-gold/50 flex items-center justify-center font-mono text-sm text-gold relative z-10 mb-6">
                {s.n}
              </div>
              <h3 className="font-display text-xl text-paper mb-2">{s.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
