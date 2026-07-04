const stack = [
  "React", "Tailwind CSS", "Node.js", "JavaScript", "Framer Motion",
  "REST APIs", "MongoDB", "Figma to Code", "Netlify", "Responsive Design",
];

export default function Marquee() {
  const items = [...stack, ...stack];
  return (
    <div className="border-y border-line bg-surface/60 py-5 overflow-hidden">
      <div className="flex w-max animate-marquee gap-12">
        {items.map((item, i) => (
          <span
            key={i}
            className="font-mono text-sm uppercase tracking-widest text-muted whitespace-nowrap flex items-center gap-3"
          >
            {item}
            <span className="text-gold">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
