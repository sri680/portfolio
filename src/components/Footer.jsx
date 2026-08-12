// Footer: final branding and quick navigation for the portfolio.
const Footer = () => {
  return (
    <footer className="mx-auto max-w-6xl px-4 pb-12 pt-4">
      <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-sm text-slate-400 md:flex-row">
        <p>© 2026 {"Sricharan"}. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#about" className="hover:text-violet-300">
            About
          </a>
          <a href="#projects" className="hover:text-violet-300">
            Projects
          </a>
          <a href="#contact" className="hover:text-violet-300">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
