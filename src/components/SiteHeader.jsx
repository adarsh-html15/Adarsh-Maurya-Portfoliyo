import { useState } from 'react';

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#work' },
  { label: 'Experience', href: '#experience' },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="relative z-20 mx-auto flex h-20 max-w-6xl items-center justify-between border-b border-white/15 px-5 sm:px-8">
      <a className="text-xl font-extrabold tracking-tight text-paper transition-colors hover:text-lime sm:text-2xl" href="#home" aria-label="Adarsh Maurya home" onClick={closeMenu}>
        Adarsh Maurya
      </a>
      <button
        className="flex flex-col gap-1.5 rounded p-2 text-paper outline-none focus-visible:ring-2 focus-visible:ring-lime md:hidden"
        type="button"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="h-px w-6 bg-current" /><span className="h-px w-6 bg-current" />
      </button>
      <nav
        id="primary-navigation"
        className={`${menuOpen ? 'flex' : 'hidden'} absolute right-5 top-16 min-w-48 flex-col gap-2 rounded-xl border border-white/10 bg-[#191919] p-3 shadow-2xl md:static md:flex md:min-w-0 md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        aria-label="Main navigation"
      >
        {navigation.map(({ label, href }) => (
          <a className="rounded-lg px-3 py-2 text-sm font-semibold text-paper transition-colors hover:text-lime md:px-0" href={href} key={href} onClick={closeMenu}>{label}</a>
        ))}
        <a href="#contact" className="rounded-full border border-coral px-4 py-2 text-sm font-semibold text-coral transition-colors hover:bg-lime hover:text-ink" onClick={closeMenu}>
          Contact <span>↗</span>
        </a>
      </nav>
    </header>
  );
}
