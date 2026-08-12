import { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";

const navItems = [
  { label: "About Me", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
  { label: "Resume", href: "#resume" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-4  backdrop-blur-md md:pt-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between rounded-full border border-white/10 bg-slate-900/80 px-4 py-3 shadow-lg shadow-slate-950/40 backdrop-blur-md">
          <a
            href="#home"
            className="flex items-center gap-3"
            aria-label="Sricharan home"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-violet-500 to-fuchsia-500 text-sm font-black text-white shadow-md shadow-violet-500/40">
              S
            </div>
            <span className="text-lg font-bold tracking-wide text-white">
              Sricharan
            </span>
          </a>

          <nav className="hidden md:block" aria-label="Main navigation">
            <ul className="flex items-center gap-8 text-sm font-medium text-slate-200">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="transition-colors duration-200 hover:text-violet-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="#contact"
            className="hidden rounded-full bg-violet-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-500/30 transition hover:bg-violet-400 md:inline-flex"
          >
            Hire Me
          </a>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10 md:hidden"
          >
            {isMenuOpen ? (
              <XMarkIcon className="h-6 w-6" />
            ) : (
              <Bars3Icon className="h-6 w-6" />
            )}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="mt-3 md:hidden" aria-label="Mobile navigation">
            <ul className="space-y-2 rounded-2xl border border-white/10 bg-slate-900/95 p-3 shadow-xl shadow-slate-950/50 backdrop-blur-md">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block rounded-xl px-4 py-3 text-base font-medium text-slate-200 transition hover:bg-violet-500/10 hover:text-violet-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="mt-2 block rounded-xl bg-violet-500 px-4 py-3 text-center text-base font-semibold text-white transition hover:bg-violet-400"
                >
                  Hire Me
                </a>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Navbar;
