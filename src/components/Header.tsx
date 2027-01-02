import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Globe, Menu, X } from 'lucide-react';
import { AppId, LINKS, Lang, SiteCopy } from '../data/translations';

export type PageRoute = 'home' | 'boulangerie' | 'boutique' | 'contact';

interface HeaderProps {
  lang: Lang;
  copy: SiteCopy['nav'];
  currentRoute: PageRoute;
  onToggleLang: () => void;
  onNavigate: (route: PageRoute, opts?: { bakeryFilter?: 'toutes' | AppId; anchorId?: string }) => void;
}

export function Header({
  lang,
  copy,
  currentRoute,
  onToggleLang,
  onNavigate,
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

  const go = (
    route: PageRoute,
    opts?: { bakeryFilter?: 'toutes' | AppId; anchorId?: string }
  ) => {
    setDropdownOpen(false);
    setMobileOpen(false);
    onNavigate(route, opts);
  };

  const appsActive =
    currentRoute === 'boulangerie' || currentRoute === 'boutique';

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAF8]/95 backdrop-blur-sm border-b border-[#E4E2DC]">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Clean single-element brand wordmark */}
        <button
          type="button"
          onClick={() => go('home')}
          dir="ltr"
          className="font-display text-xl font-bold tracking-tight text-[#18181B] whitespace-nowrap shrink-0 cursor-pointer"
        >
          Intrimind
        </button>

        {/* Zone 2: Clean multi-page navigation with Applications dropdown */}
        <nav
          aria-label={copy.mainNavLabel}
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52525B]"
        >
          <button
            type="button"
            onClick={() => go('home')}
            className={`whitespace-nowrap shrink-0 transition-colors min-h-[40px] ${
              currentRoute === 'home'
                ? 'text-[#18181B] underline underline-offset-8 decoration-[#1F3A32] decoration-2'
                : 'hover:text-[#18181B]'
            }`}
          >
            {copy.home}
          </button>

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors min-h-[40px] ${
                appsActive
                  ? 'text-[#18181B] underline underline-offset-8 decoration-[#1F3A32] decoration-2'
                  : 'hover:text-[#18181B]'
              }`}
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
                {/* Suite Boulangerie page + direct app filters */}
                <div className="p-2.5 rounded-lg hover:bg-[#FAFAF8] transition-colors">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => go('boulangerie', { bakeryFilter: 'toutes' })}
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
                        onClick={() =>
                          go('boulangerie', {
                            bakeryFilter: sub.id,
                            anchorId: 'applications-boulangerie',
                          })
                        }
                        className="w-full text-start px-2 py-1.5 rounded-md text-xs font-medium text-[#52525B] hover:text-[#1F3A32] hover:bg-[#E9EEEB]/60 transition-colors"
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="my-1.5 border-t border-[#E4E2DC]" />

                {/* Gestion Boutique page + quick Demo & Web Cloud links */}
                <div className="p-2.5 rounded-lg hover:bg-[#E9EEEB]/45 transition-colors">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => go('boutique')}
                    className="w-full text-start"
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
                  <div className="mt-2.5 pt-2 border-t border-[#E4E2DC]/80 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                    <a
                      href={LINKS.boutiqueDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setDropdownOpen(false)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#1F3A32] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      <span>{copy.dropdown.boutiqueDemoLink}</span>
                      <ArrowRight
                        className={`w-3 h-3 ${lang === 'ar' ? 'rotate-180' : ''}`}
                        strokeWidth={1.75}
                      />
                    </a>
                    <a
                      href={LINKS.boutiqueCloudUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setDropdownOpen(false)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#52525B] hover:text-[#18181B] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      <span>{copy.dropdown.boutiqueCloudLink}</span>
                      <ArrowRight
                        className={`w-3 h-3 ${lang === 'ar' ? 'rotate-180' : ''}`}
                        strokeWidth={1.75}
                      />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => go('contact')}
            className={`whitespace-nowrap shrink-0 transition-colors min-h-[40px] ${
              currentRoute === 'contact'
                ? 'text-[#18181B] underline underline-offset-8 decoration-[#1F3A32] decoration-2'
                : 'hover:text-[#18181B]'
            }`}
          >
            {copy.contact}
          </button>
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
            onClick={() => go('contact')}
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
          <nav aria-label={copy.mobileNavLabel} className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => go('home')}
              className="py-3 text-start text-base font-medium text-[#18181B] border-b border-[#E4E2DC]/60"
            >
              {copy.home}
            </button>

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
                      onClick={() =>
                        go('boulangerie', { bakeryFilter: 'toutes' })
                      }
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
                          onClick={() =>
                            go('boulangerie', {
                              bakeryFilter: sub.id,
                              anchorId: 'applications-boulangerie',
                            })
                          }
                          className="text-start py-1.5 ps-2 text-xs text-[#52525B] hover:text-[#1F3A32]"
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#E4E2DC]/60 space-y-2">
                    <button
                      type="button"
                      onClick={() => go('boutique')}
                      className="text-start w-full"
                    >
                      <div className="text-sm font-semibold text-[#18181B]">
                        {copy.dropdown.boutiqueTitle}
                      </div>
                      <div className="text-xs text-[#1F3A32]">
                        {copy.dropdown.boutiqueMeta}
                      </div>
                    </button>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 ps-2">
                      <a
                        href={LINKS.boutiqueDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setMobileOpen(false)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#1F3A32] py-1"
                      >
                        <span>{copy.dropdown.boutiqueDemoLink}</span>
                        <ArrowRight
                          className={`w-3 h-3 ${lang === 'ar' ? 'rotate-180' : ''}`}
                          strokeWidth={1.75}
                        />
                      </a>
                      <a
                        href={LINKS.boutiqueCloudUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setMobileOpen(false)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#52525B] py-1"
                      >
                        <span>{copy.dropdown.boutiqueCloudLink}</span>
                        <ArrowRight
                          className={`w-3 h-3 ${lang === 'ar' ? 'rotate-180' : ''}`}
                          strokeWidth={1.75}
                        />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => go('contact')}
              className="py-3 text-start text-base font-medium text-[#18181B]"
            >
              {copy.contact}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
