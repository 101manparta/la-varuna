import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Language, RESORT_CONTACT, UI_COPY } from '../data/resortData';

interface NavbarProps {
  lang: Language;
  logoUrl?: string;
  onReserveClick: () => void;
}

export function Navbar({ lang, logoUrl, onReserveClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const copy = UI_COPY[lang].nav;

  const links = [
    { href: '#villas', label: copy.villas },
    { href: '#folders', label: copy.folders },
    { href: '#tiktok-reviews', label: copy.tiktok },
    { href: '#booking', label: copy.booking },
    { href: '#location', label: copy.location },
  ];

  return (
    <header className="glass-nav relative z-30 rounded-t-[24px] sm:rounded-t-[28px]">
      <div className="flex items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
        {/* Zone 1: Circular Logo + Single-Line Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded-full pr-1"
        >
          <img
            src={logoUrl || '/assets/lavaruna-logo-round.png'}
            alt="La Varuna Kintamani"
            className="h-9 w-9 rounded-full object-cover ring-1 ring-white/45 shadow-sm shrink-0 bg-white"
          />
          <span className="font-display text-base font-semibold tracking-tight text-white whitespace-nowrap shrink-0">
            {RESORT_CONTACT.brand}
          </span>
        </a>

        {/* Zone 2: 5 Single-Line Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-white/85"
        >
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:text-white hover:border-white/70 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onReserveClick}
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#165DFC] hover:bg-[#1249D6] rounded-xl shadow-[0_6px_20px_rgba(22,93,252,0.35)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {copy.reserve}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-xl bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="lg:hidden border-t border-white/15 px-5 py-4 flex flex-col gap-2 bg-[#0F141E]/90 backdrop-blur-xl"
        >
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 px-3 text-sm font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
