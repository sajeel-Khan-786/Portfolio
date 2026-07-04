export default function Footer() {
  return (
    <footer className="bg-ink border-t border-line py-8">
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-display text-lg text-paper">
          Sajeel<span className="text-gold">.</span>
        </p>
        <p className="text-xs font-mono text-muted uppercase tracking-widest">
          © {new Date().getFullYear()} M. Sajeel Khan — Built with React
        </p>
        <a href="#top" className="text-xs font-mono uppercase tracking-widest text-muted hover:text-gold transition-colors">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
