import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Download,
  ExternalLink,
  KeyRound,
  Maximize2,
  Monitor,
  Play,
  X,
} from 'lucide-react';
import { ASSETS, LINKS, Lang, SiteCopy } from '../data/translations';
import { ResilientImage } from '../components/ResilientImage';
import { ProductOrderForm } from '../components/ProductOrderForm';

interface BoutiquePageProps {
  lang: Lang;
  copy: SiteCopy;
  onGoHome: () => void;
  onGoBakery: () => void;
  onGoContact: () => void;
}

export function BoutiquePage({
  lang,
  copy,
  onGoHome,
  onGoBakery,
  onGoContact,
}: BoutiquePageProps) {
  const section = copy.boutiqueSection;
  const [activeScreenIdx, setActiveScreenIdx] = useState<number | null>(null);

  useEffect(() => {
    if (activeScreenIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveScreenIdx(null);
      } else if (e.key === 'ArrowRight') {
        setActiveScreenIdx((prev) =>
          prev === null ? null : (prev + 1) % section.screens.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveScreenIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + section.screens.length) % section.screens.length
        );
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeScreenIdx, section.screens.length]);

  const scrollToOrder = () => {
    const el = document.getElementById('commander-boutique');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeScreen =
    activeScreenIdx !== null ? section.screens[activeScreenIdx] : null;

  return (
    <>
      {/* Dedicated Gestion Boutique Hero */}
      <section className="pt-8 pb-16 md:pt-10 md:pb-20 border-b border-[#E4E2DC]">
        <div className="max-w-6xl mx-auto px-6">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-[#71717A] mb-8"
          >
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-1.5 hover:text-[#18181B] transition-colors"
            >
              <ArrowLeft
                className={`w-3.5 h-3.5 ${lang === 'ar' ? 'rotate-180' : ''}`}
                strokeWidth={1.75}
              />
              <span>{copy.nav.home}</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#18181B] font-medium">{section.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#1F3A32] mb-2">
                {section.kicker}
              </p>
              <p className="text-xs text-[#71717A] mb-4">{section.meta}</p>
              <h1 className="font-display text-[clamp(2.3rem,4.2vw,3.6rem)] font-bold leading-[1.06] tracking-tight text-[#18181B] text-balance">
                {section.title}
              </h1>
              <p className="text-base md:text-lg text-[#52525B] leading-relaxed mt-5 max-w-xl">
                {section.subtitle}
              </p>
              <p className="mt-4 text-sm text-[#52525B]">
                <span className="font-medium text-[#18181B]">
                  {section.audienceLabel} :
                </span>{' '}
                {section.audienceText}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                <a
                  href={LINKS.boutiqueExeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#1F3A32] hover:bg-[#172B25] rounded-lg transition-colors min-h-[44px]"
                >
                  <Download className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                  <span>{section.primaryCta}</span>
                </a>
                <a
                  href={LINKS.boutiqueDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#18181B] bg-white border border-[#E4E2DC] hover:bg-[#F2F1ED] rounded-lg transition-colors min-h-[44px]"
                >
                  <Play
                    className="w-4 h-4 shrink-0 text-[#1F3A32]"
                    strokeWidth={1.75}
                  />
                  <span>{section.demoCta}</span>
                </a>
                <a
                  href={LINKS.boutiqueCloudUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#1F3A32] bg-[#E9EEEB] hover:bg-[#DCE4DF] border border-[#1F3A32]/20 rounded-lg transition-colors min-h-[44px]"
                >
                  <Cloud className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                  <span>{section.cloudCta}</span>
                </a>
              </div>

              <p className="mt-5 text-xs text-[#71717A]">{section.footnote}</p>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] sm:min-h-[340px] lg:min-h-[420px] rounded-xl overflow-hidden border border-[#E4E2DC] bg-[#F2F1ED]">
                <ResilientImage
                  src={ASSETS.boutiqueHero}
                  alt={section.heroAlt}
                  fallbackLabel={section.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4-column outcome strip */}
          <div className="mt-14 pt-8 border-t border-[#E4E2DC] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {section.metrics.map((m) => (
              <div key={m.label} className="space-y-1">
                <div className="font-display text-2xl font-semibold tracking-tight tabular-nums text-[#18181B]">
                  {m.value}
                </div>
                <div className="text-sm font-medium text-[#18181B]">
                  {m.label}
                </div>
                <div className="text-xs text-[#71717A]">{m.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 Access Modes Comparison */}
      <section className="py-20 md:py-24 bg-white border-b border-[#E4E2DC]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#1F3A32] mb-2">
              {section.accessModesKicker}
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#18181B] text-balance">
              {section.accessModesTitle}
            </h2>
            <p className="text-sm md:text-base text-[#52525B] mt-3 leading-relaxed">
              {section.accessModesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {section.accessModes.map((mode) => {
              const href =
                mode.kind === 'external-demo'
                  ? LINKS.boutiqueDemoUrl
                  : mode.kind === 'external-exe'
                  ? LINKS.boutiqueExeUrl
                  : LINKS.boutiqueCloudUrl;
              const Icon =
                mode.kind === 'external-demo'
                  ? Play
                  : mode.kind === 'external-exe'
                  ? Monitor
                  : Cloud;
              const isPrimary = Boolean(mode.recommended);

              return (
                <article
                  key={mode.id}
                  className={`rounded-xl border p-6 md:p-7 flex flex-col justify-between ${
                    isPrimary
                      ? 'bg-[#FAFAF8] border-[#1F3A32]/45'
                      : 'bg-white border-[#E4E2DC]'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2.5 text-[#1F3A32] mb-4">
                      <Icon className="w-5 h-5 shrink-0" strokeWidth={1.75} />
                      <span className="text-xs font-medium text-[#52525B]">
                        {mode.subtitle}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-[#18181B]">
                      {mode.title}
                    </h3>
                    <p className="text-sm text-[#52525B] leading-relaxed mt-3">
                      {mode.description}
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#E4E2DC]">
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg transition-colors min-h-[44px] ${
                        isPrimary
                          ? 'text-white bg-[#1F3A32] hover:bg-[#172B25]'
                          : 'text-[#18181B] bg-[#FAFAF8] border border-[#E4E2DC] hover:bg-[#F2F1ED]'
                      }`}
                    >
                      {mode.kind === 'external-exe' ? (
                        <Download
                          className="w-4 h-4 shrink-0"
                          strokeWidth={1.75}
                        />
                      ) : (
                        <ExternalLink
                          className="w-4 h-4 shrink-0"
                          strokeWidth={1.75}
                        />
                      )}
                      <span>{mode.cta}</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-10 flex justify-start sm:justify-center">
            <button
              type="button"
              onClick={onGoContact}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-[#18181B] bg-[#F2F1ED] hover:bg-[#E8E6E0] border border-[#E4E2DC] rounded-lg transition-colors min-h-[44px]"
            >
              <KeyRound
                className="w-4 h-4 text-[#1F3A32] shrink-0"
                strokeWidth={1.75}
              />
              <span>{section.accessModesContactCta}</span>
              <ArrowRight
                className={`w-4 h-4 shrink-0 ${lang === 'ar' ? 'rotate-180' : ''}`}
                strokeWidth={1.75}
              />
            </button>
          </div>
        </div>
      </section>

      {/* Real Screenshots Gallery (promoted right after hero so visitors see the software immediately) */}
      <section className="py-20 md:py-24 bg-[#F2F1ED]/55 border-b border-[#E4E2DC]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-medium text-[#1F3A32] mb-2">
              {section.screensKicker}
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#18181B] text-balance">
              {section.screensTitle}
            </h2>
            <p className="text-sm md:text-base text-[#52525B] mt-3 leading-relaxed">
              {section.screensSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {section.screens.map((screen, idx) => (
              <article
                key={screen.id}
                className="bg-white border border-[#E4E2DC] rounded-xl overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setActiveScreenIdx(idx)}
                  aria-label={`${section.screensZoomHint} — ${screen.title}`}
                  className="group relative aspect-[1362/623] w-full bg-[#161918] border-b border-[#E4E2DC] overflow-hidden text-start cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3A32] focus-visible:ring-inset"
                >
                  <ResilientImage
                    src={ASSETS.boutiqueScreens[screen.id]}
                    alt={screen.alt}
                    fallbackLabel={screen.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.015]"
                  />
                  <span className="absolute inset-0 bg-[#18181B]/0 group-hover:bg-[#18181B]/20 transition-colors flex items-end justify-end p-3 pointer-events-none">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#18181B]/85 text-white text-xs font-medium opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                      <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                      <span>{section.screensZoomHint}</span>
                    </span>
                  </span>
                </button>
                <div className="p-4 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#18181B]">
                      {screen.title}
                    </h3>
                    <p className="text-sm text-[#52525B] mt-1 leading-relaxed">
                      {screen.caption}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveScreenIdx(idx)}
                    aria-label={`${section.screensZoomHint} — ${screen.title}`}
                    className="shrink-0 p-2 rounded-lg border border-[#E4E2DC] text-[#52525B] hover:text-[#18181B] hover:bg-[#F2F1ED] transition-colors"
                  >
                    <Maximize2 className="w-4 h-4" strokeWidth={1.75} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Full Verified Features + Sticky Photography */}
      <section className="py-20 md:py-24 bg-white border-b border-[#E4E2DC]">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#18181B] text-balance">
                {section.featuresTitle}
              </h2>
              <p className="text-sm md:text-base text-[#52525B] leading-relaxed mt-3">
                {section.featuresSubtitle}
              </p>
            </div>
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#E4E2DC] bg-[#F2F1ED]">
              <ResilientImage
                src={ASSETS.boutiquePos}
                alt={section.posAlt}
                fallbackLabel={section.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {section.featureGroups.map((group) => (
              <article
                key={group.number}
                className="bg-[#FAFAF8] border border-[#E4E2DC] rounded-xl p-6"
              >
                <h3 className="font-display text-lg font-semibold text-[#18181B]">
                  {group.number}. {group.title}
                </h3>
                <ul className="mt-4 space-y-3.5">
                  {group.items.map((item) => (
                    <li key={item.name} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-[#1F3A32] shrink-0 mt-1"
                        strokeWidth={2}
                      />
                      <div>
                        <div className="text-sm font-medium text-[#18181B]">
                          {item.name}
                        </div>
                        <p className="text-sm text-[#52525B] leading-relaxed mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights + Trial → Lifetime License */}
      <section className="py-20 md:py-24 bg-[#F2F1ED]/55">
        <div className="max-w-6xl mx-auto px-6 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 bg-white border border-[#E4E2DC] rounded-xl p-6 md:p-8 flex flex-col justify-between">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#18181B] mb-6">
                  {section.highlightsTitle}
                </h2>
                <div className="divide-y divide-[#E4E2DC]">
                  {section.highlights.map((h) => (
                    <div key={h.number} className="py-4 first:pt-0 last:pb-0">
                      <h3 className="font-display text-base font-semibold text-[#18181B]">
                        {h.number}. {h.title}
                      </h3>
                      <p className="text-sm text-[#52525B] leading-relaxed mt-1">
                        {h.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#1F3A32] text-white rounded-xl p-6 md:p-8 flex flex-col justify-between">
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-balance">
                  {section.offerTitle}
                </h2>
                <div className="mt-6 space-y-5">
                  {section.offerSteps.map((step) => (
                    <div key={step.number}>
                      <div className="text-sm font-semibold text-white">
                        {step.number}. {step.title}
                      </div>
                      <p className="text-sm text-white/80 leading-relaxed mt-1">
                        {step.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/15 space-y-3">
                <p className="text-xs text-white/75">{section.offerNote}</p>
                <a
                  href={LINKS.boutiqueExeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium text-[#18181B] bg-white hover:bg-[#F2F1ED] rounded-lg transition-colors min-h-[44px]"
                >
                  <Download className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                  <span>{section.primaryCta}</span>
                </a>
                <button
                  type="button"
                  onClick={scrollToOrder}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium text-white border border-white/30 hover:bg-white/10 rounded-lg transition-colors min-h-[44px]"
                >
                  <KeyRound className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                  <span>{section.secondaryCta}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Dedicated Gestion Boutique Order Form */}
          <ProductOrderForm
            id="commander-boutique"
            category="boutique"
            lang={lang}
            copy={copy.contactSection}
            appItems={copy.appsSection.items}
            surface="muted"
          />
        </div>
      </section>

      {/* Quiet cross-link to the other Intrimind product */}
      <section className="py-12 border-t border-[#E4E2DC] bg-white">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs text-[#71717A]">
              {copy.hero.bakeryCard.meta}
            </div>
            <div className="font-display text-lg font-semibold text-[#18181B]">
              {copy.hero.bakeryCard.title}
            </div>
          </div>
          <button
            type="button"
            onClick={onGoBakery}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1F3A32] hover:underline underline-offset-4 w-fit"
          >
            <span>{copy.hero.bakeryCard.cta}</span>
            <ArrowRight
              className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`}
              strokeWidth={1.75}
            />
          </button>
        </div>
      </section>

      {/* Screenshot Lightbox Modal */}
      {activeScreen && activeScreenIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeScreen.title}
          className="fixed inset-0 z-50 bg-[#18181B]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveScreenIdx(null)}
        >
          <div
            className="w-full max-w-6xl bg-[#161918] border border-white/15 rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10 text-white">
              <div className="min-w-0">
                <div className="font-display text-base font-semibold truncate">
                  {activeScreen.title}
                </div>
                <div className="text-xs text-white/70 truncate">
                  {activeScreenIdx + 1} / {section.screens.length} —{' '}
                  {activeScreen.caption}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveScreenIdx(null)}
                aria-label={section.screensCloseLabel}
                className="shrink-0 p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" strokeWidth={1.75} />
              </button>
            </div>

            <div className="relative bg-[#0E1110]">
              <img
                src={ASSETS.boutiqueScreens[activeScreen.id]}
                alt={activeScreen.alt}
                className="w-full h-auto max-h-[75vh] object-contain mx-auto block"
              />
              <button
                type="button"
                onClick={() =>
                  setActiveScreenIdx(
                    (activeScreenIdx - 1 + section.screens.length) %
                      section.screens.length
                  )
                }
                aria-label={section.screensPrevLabel}
                className="absolute start-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#18181B]/80 border border-white/15 text-white hover:bg-[#18181B] transition-colors"
              >
                <ChevronLeft
                  className="w-5 h-5 rtl:rotate-180"
                  strokeWidth={1.75}
                />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveScreenIdx(
                    (activeScreenIdx + 1) % section.screens.length
                  )
                }
                aria-label={section.screensNextLabel}
                className="absolute end-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#18181B]/80 border border-white/15 text-white hover:bg-[#18181B] transition-colors"
              >
                <ChevronRight
                  className="w-5 h-5 rtl:rotate-180"
                  strokeWidth={1.75}
                />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
