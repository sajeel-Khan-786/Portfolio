import { useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineMail, HiOutlinePhone } from "react-icons/hi";
import { HiOutlineArrowUpRight } from "react-icons/hi2";
import { FaLinkedinIn, FaGithub, FaInstagram, FaWhatsapp } from "react-icons/fa";

const CONTACT = {
  email: "khansajeel012@gmail.com",
  phone: "0317 6339076",
  whatsapp: "923176339076", // country code, no + or spaces
  linkedin: "https://linkedin.com/in/yourname",
  github: "https://github.com/yourname",
  instagram: "https://instagram.com/yourname",
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`New project inquiry from ${form.name || "website"}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-surface/40 border-t border-line relative overflow-hidden">
      <div className="absolute inset-0 grid-lines opacity-40 pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-6 md:px-10 grid md:grid-cols-[1fr_1.1fr] gap-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold mb-4">Contact</p>
          <h2 className="font-display text-3xl md:text-[2.75rem] leading-tight text-paper">
            Have a project in mind? Let's build it.
          </h2>
          <p className="mt-6 text-muted leading-relaxed max-w-md">
            Whether it's a full website, a redesign, or something custom —
            tell me what you're building and I'll get back to you within a day.
          </p>

          <div className="mt-9 flex flex-col gap-4">
            <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-3 text-paper hover:text-gold transition-colors">
              <span className="w-10 h-10 rounded-full border border-line flex items-center justify-center"><HiOutlineMail /></span>
              {CONTACT.email}
            </a>
            <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-3 text-paper hover:text-gold transition-colors">
              <span className="w-10 h-10 rounded-full border border-line flex items-center justify-center"><HiOutlinePhone /></span>
              {CONTACT.phone}
            </a>
            <a
              href={`https://wa.me/${CONTACT.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-paper hover:text-gold transition-colors"
            >
              <span className="w-10 h-10 rounded-full border border-line flex items-center justify-center"><FaWhatsapp /></span>
              Message on WhatsApp
            </a>
          </div>

          <div className="mt-9 flex items-center gap-4">
            {[
              { icon: <FaLinkedinIn />, href: CONTACT.linkedin },
              { icon: <FaGithub />, href: CONTACT.github },
              { icon: <FaInstagram />, href: CONTACT.instagram },
            ].map((s, i) => (
              <a
                key={i}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-line flex items-center justify-center text-muted hover:border-gold hover:text-gold transition-colors"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-surface border border-line rounded-2xl p-7 md:p-9"
        >
          <div className="flex flex-col gap-5">
            <div>
              <label className="font-mono text-[0.65rem] uppercase tracking-widest text-muted">Name</label>
              <input
                required
                name="name"
                value={form.name}
                onChange={handleChange}
                type="text"
                placeholder="Your name"
                className="mt-2 w-full bg-ink border border-line rounded-xl px-4 py-3 text-paper placeholder:text-muted/60 focus:outline-none focus:border-gold transition-colors"
              />
            </div>
            <div>
              <label className="font-mono text-[0.65rem] uppercase tracking-widest text-muted">Email</label>
              <input
                required
                name="email"
                value={form.email}
                onChange={handleChange}
                type="email"
                placeholder="you@company.com"
                className="mt-2 w-full bg-ink border border-line rounded-xl px-4 py-3 text-paper placeholder:text-muted/60 focus:outline-none focus:border-gold transition-colors"
              />
            </div>
            <div>
              <label className="font-mono text-[0.65rem] uppercase tracking-widest text-muted">Project details</label>
              <textarea
                required
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={5}
                placeholder="Tell me about your project..."
                className="mt-2 w-full bg-ink border border-line rounded-xl px-4 py-3 text-paper placeholder:text-muted/60 focus:outline-none focus:border-gold transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-gold text-ink font-mono text-sm uppercase tracking-widest px-6 py-3.5 rounded-full hover:bg-gold-light transition-colors mt-2"
            >
              Send message
              <HiOutlineArrowUpRight />
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
