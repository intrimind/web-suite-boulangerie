import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Menu, X } from 'lucide-react';
import { AppId, Lang, SiteCopy } from '../data/translations';

interface HeaderProps {
  lang: Lang;
  copy: SiteCopy['nav'];
  onToggleLang: () => void;
  onSelectBakery: (appId?: AppId) => void;
  onSelectBoutique: () => void;
  onContactClick: () => void;
}

export function Header({
  lang,
  copy,
  onToggleLang,
  onSelectBakery,
  onSelectBoutique,
  onContactClick,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileAppsOpen, setMobileAppsOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!dropdownOpen) return;
    const handleOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [dropdownOpen]);

  const handleBakeryPick = (appId?: AppId) => {
    setDropdownOpen(false);
    setMobileOpen(false);
    onSelectBakery(appId);
  };

  const handleBoutiquePick = () => {
    setDropdownOpen(false);
    setMobileOpen(false);
    onSelectBoutique();
  };

  const handleContact = () => {
    setDropdownOpen(false);
    setMobileOpen(false);
    onContactClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAF8]/95 backdrop-blur-sm border-b border-[#E4E2DC]">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Clean single-element brand wordmark */}
        <a
          href="#top"
          dir="ltr"
          className="font-display text-xl font-bold tracking-tight text-[#18181B] whitespace-nowrap shrink-0"
        >
          Intrimind
        </a>

        {/* Zone 2: Navigation with Applications dropdown */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52525B]"
        >
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#52525B] hover:text-[#18181B] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <span>{copy.apps}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  dropdownOpen ? 'rotate-180 text-[#18181B]' : ''
                }`}
                strokeWidth={1.75}
              />
            </button>

            {dropdownOpen && (
              <div
                role="menu"
                className="absolute top-full start-0 mt-2 w-[340px] bg-white border border-[#E4E2DC] rounded-xl shadow-lg p-2 z-50"
              >
                {/* Suite Boulangerie group */}
                <div className="p-2.5 rounded-lg hover:bg-[#FAFAF8] transition-colors">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleBakeryPick()}
                    className="w-full text-start"
                  >
                    <div className="font-display text-sm font-semibold text-[#18181B]">
                      {copy.dropdown.bakeryTitle}
                    </div>
                    <div className="text-xs text-[#71717A] mt-0.5">
                      {copy.dropdown.bakeryMeta}
                    </div>
                  </button>
                  <div className="mt-2.5 pt-2 border-t border-[#E4E2DC]/80 flex flex-col gap-0.5">
                    {copy.dropdown.bakeryItems.map((sub) => (
                      <button
                        key={sub.id}
                        type="button"
                        role="menuitem"
                        onClick={() => handleBakeryPick(sub.id)}
                        className="w-full text-start px-2 py-1.5 rounded-md text-xs font-medium text-[#52525B] hover:text-[#1F3A32] hover:bg-[#E9EEEB]/60 transition-colors"
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="my-1.5 border-t border-[#E4E2DC]" />

                {/* Gestion Boutique item */}
                <button
                  type="button"
                  role="menuitem"
                  onClick={handleBoutiquePick}
                  className="w-full text-start p-2.5 rounded-lg hover:bg-[#E9EEEB]/50 transition-colors"
                >
                  <div className="font-display text-sm font-semibold text-[#18181B]">
                    {copy.dropdown.boutiqueTitle}
                  </div>
                  <div className="text-xs text-[#1F3A32] font-medium mt-0.5">
                    {copy.dropdown.boutiqueMeta}
                  </div>
                  <p className="text-xs text-[#52525B] leading-relaxed mt-1">
                    {copy.dropdown.boutiqueDesc}
                  </p>
                </button>
              </div>
            )}
          </div>

          <a
            href="#installation"
            className="hover:text-[#18181B] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            {copy.install}
          </a>
          <a
            href="#contact"
            className="hover:text-[#18181B] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            {copy.contact}
          </a>
        </nav>

        {/* Zone 3: Language switcher + Primary CTA */}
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

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E4E2DC] bg-[#FAFAF8] px-6 py-4 max-h-[80vh] overflow-y-auto">
          <nav aria-label="Navigation mobile" className="flex flex-col gap-1">
            <div className="border-b border-[#E4E2DC]/60 pb-2">
              <button
                type="button"
                onClick={() => setMobileAppsOpen((prev) => !prev)}
                aria-expanded={mobileAppsOpen}
                className="w-full py-3 flex items-center justify-between text-base font-medium text-[#18181B]"
              >
                <span>{copy.apps}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileAppsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {mobileAppsOpen && (
                <div className="ps-3 pb-2 space-y-3">
                  <div>
                    <button
                      type="button"
                      onClick={() => handleBakeryPick()}
                      className="text-start w-full py-1"
                    >
                      <div className="text-sm font-semibold text-[#18181B]">
                        {copy.dropdown.bakeryTitle}
                      </div>
                      <div className="text-xs text-[#71717A]">
                        {copy.dropdown.bakeryMeta}
                      </div>
                    </button>
                    <div className="mt-1 flex flex-col">
                      {copy.dropdown.bakeryItems.map((sub) => (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => handleBakeryPick(sub.id)}
                          className="text-start py-1.5 ps-2 text-xs text-[#52525B] hover:text-[#1F3A32]"
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleBoutiquePick}
                    className="text-start w-full pt-2 border-t border-[#E4E2DC]/60"
                  >
                    <div className="text-sm font-semibold text-[#18181B]">
                      {copy.dropdown.boutiqueTitle}
                    </div>
                    <div className="text-xs text-[#1F3A32]">
                      {copy.dropdown.boutiqueMeta}
                    </div>
                  </button>
                </div>
              )}
            </div>

            <a
              href="#installation"
              onClick={() => setMobileOpen(false)}
              className="py-3 text-base font-medium text-[#18181B] border-b border-[#E4E2DC]/60"
            >
              {copy.install}
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="py-3 text-base font-medium text-[#18181B]"
            >
              {copy.contact}
            </a>
            <button
              type="button"
              onClick={handleContact}
              className="mt-3 w-full py-3 px-4 text-sm font-medium text-white bg-[#1F3A32] hover:bg-[#172B25] rounded-lg transition-colors min-h-[44px]"
            >
              {copy.cta}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
