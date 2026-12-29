import { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { Lang, SiteCopy } from '../data/translations';

interface HeaderProps {
  lang: Lang;
  copy: SiteCopy['nav'];
  onToggleLang: () => void;
  onContactClick: () => void;
}

export function Header({
  lang,
  copy,
  onToggleLang,
  onContactClick,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#applications', label: copy.apps },
    { href: '#installation', label: copy.install },
    { href: '#apercu', label: copy.preview },
    { href: '#contact', label: copy.contact },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleContact = () => {
    setMobileOpen(false);
    onContactClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAF8]/95 backdrop-blur-sm border-b border-[#E4E2DC]">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          dir="ltr"
          className="font-display text-xl font-bold tracking-tight text-[#18181B] whitespace-nowrap shrink-0"
        >
          Intrimind
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52525B]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#18181B] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language toggle + Primary action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={
              lang === 'fr' ? 'Passer le site en arabe' : 'التبديل إلى الفرنسية'
            }
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#18181B] bg-[#F2F1ED] hover:bg-[#E8E6E0] border border-[#E4E2DC] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <Globe className="w-3.5 h-3.5 text-[#1F3A32]" strokeWidth={1.75} />
            <span>{copy.langSwitchLabel}</span>
          </button>

          <button
            type="button"
            onClick={handleContact}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#1F3A32] hover:bg-[#172B25] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            {copy.cta}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? copy.closeMenu : copy.openMenu}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#18181B] hover:bg-[#F2F1ED] transition-colors"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#E4E2DC] bg-[#FAFAF8] px-6 py-4">
          <nav aria-label="Navigation mobile" className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="py-3 text-base font-medium text-[#18181B] border-b border-[#E4E2DC]/60 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleContact}
              className="mt-4 w-full py-3 px-4 text-sm font-medium text-white bg-[#1F3A32] hover:bg-[#172B25] rounded-lg transition-colors min-h-[44px]"
            >
              {copy.cta}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
