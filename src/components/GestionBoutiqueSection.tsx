import { useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  KeyRound,
  Maximize2,
  X,
} from 'lucide-react';
import { ASSETS, LINKS, SiteCopy } from '../data/translations';
import { ResilientImage } from './ResilientImage';

interface GestionBoutiqueSectionProps {
  copy: SiteCopy['boutiqueSection'];
  onRequestLicense: () => void;
}

export function GestionBoutiqueSection({
  copy,
  onRequestLicense,
}: GestionBoutiqueSectionProps) {
  const [activeScreenIdx, setActiveScreenIdx] = useState<number | null>(null);

  useEffect(() => {
    if (activeScreenIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveScreenIdx(null);
      } else if (e.key === 'ArrowRight') {
        setActiveScreenIdx((prev) =>
          prev === null ? null : (prev + 1) % copy.screens.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveScreenIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + copy.screens.length) % copy.screens.length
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
  }, [activeScreenIdx, copy.screens.length]);

  const activeScreen =
    activeScreenIdx !== null ? copy.screens[activeScreenIdx] : null;
  return (
    <section
      id="gestion-boutique"
      className="py-20 md:py-24 border-t border-[#E4E2DC] bg-[#F2F1ED]/70"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Product hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#1F3A32] mb-2">
              {copy.kicker}
            </p>
            <p className="text-xs text-[#71717A] mb-4">{copy.meta}</p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.1] tracking-tight text-[#18181B] text-balance">
              {copy.title}
            </h2>
            <p className="text-base md:text-lg text-[#52525B] leading-relaxed mt-4 max-w-xl">
              {copy.subtitle}
            </p>

            <p className="mt-4 text-sm text-[#52525B]">
              <span className="font-medium text-[#18181B]">
                {copy.audienceLabel} :
              </span>{' '}
              {copy.audienceText}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={LINKS.boutiqueExeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#1F3A32] hover:bg-[#172B25] rounded-lg transition-colors min-h-[44px]"
              >
                <Download className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                <span>{copy.primaryCta}</span>
              </a>
              <button
                type="button"
                onClick={onRequestLicense}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#18181B] bg-white border border-[#E4E2DC] hover:bg-[#FAFAF8] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <KeyRound className="w-4 h-4 shrink-0 text-[#1F3A32]" strokeWidth={1.75} />
                <span>{copy.secondaryCta}</span>
              </button>
            </div>

            <p className="mt-6 text-xs text-[#71717A]">{copy.footnote}</p>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] sm:min-h-[340px] lg:min-h-[420px] rounded-xl overflow-hidden border border-[#E4E2DC] bg-white">
              <ResilientImage
                src={ASSETS.boutiqueHero}
                alt={copy.heroAlt}
                fallbackLabel={copy.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* 4-column outcome strip */}
        <div className="mt-12 pt-8 border-t border-[#E4E2DC] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {copy.metrics.map((m) => (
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

        {/* Features breakdown with editorial POS photography */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div>
              <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#18181B] text-balance">
                {copy.featuresTitle}
              </h3>
              <p className="text-sm md:text-base text-[#52525B] leading-relaxed mt-3">
                {copy.featuresSubtitle}
              </p>
            </div>
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#E4E2DC] bg-white">
              <ResilientImage
                src={ASSETS.boutiquePos}
                alt={copy.posAlt}
                fallbackLabel={copy.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {copy.featureGroups.map((group) => (
              <article
                key={group.number}
                className="bg-white border border-[#E4E2DC] rounded-xl p-6"
              >
                <h4 className="font-display text-lg font-semibold text-[#18181B]">
                  {group.number}. {group.title}
                </h4>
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

        {/* 6 Real Application Screenshots */}
        <div className="mt-20 pt-16 border-t border-[#E4E2DC]">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-medium text-[#1F3A32] mb-2">
              {copy.screensKicker}
            </p>
            <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#18181B] text-balance">
              {copy.screensTitle}
            </h3>
            <p className="text-sm text-[#52525B] mt-2 leading-relaxed">
              {copy.screensSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {copy.screens.map((screen, idx) => (
              <article
                key={screen.id}
                className="bg-white border border-[#E4E2DC] rounded-xl overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setActiveScreenIdx(idx)}
                  aria-label={`${copy.screensZoomHint} — ${screen.title}`}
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
                      <span>{copy.screensZoomHint}</span>
                    </span>
                  </span>
                </button>
                <div className="p-4 flex items-start justify-between gap-4">
                  <div>
                    <h4 className="font-display text-base font-semibold text-[#18181B]">
                      {screen.title}
                    </h4>
                    <p className="text-sm text-[#52525B] mt-1 leading-relaxed">
                      {screen.caption}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveScreenIdx(idx)}
                    aria-label={`${copy.screensZoomHint} — ${screen.title}`}
                    className="shrink-0 p-2 rounded-lg border border-[#E4E2DC] text-[#52525B] hover:text-[#18181B] hover:bg-[#F2F1ED] transition-colors"
                  >
                    <Maximize2 className="w-4 h-4" strokeWidth={1.75} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Highlights + 15-day Trial to Lifetime License */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bg-white border border-[#E4E2DC] rounded-xl p-6 md:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#18181B] mb-6">
                {copy.highlightsTitle}
              </h3>
              <div className="divide-y divide-[#E4E2DC]">
                {copy.highlights.map((h) => (
                  <div key={h.number} className="py-4 first:pt-0 last:pb-0">
                    <h4 className="font-display text-base font-semibold text-[#18181B]">
                      {h.number}. {h.title}
                    </h4>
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
              <h3 className="font-display text-2xl font-semibold tracking-tight text-balance">
                {copy.offerTitle}
              </h3>
              <div className="mt-6 space-y-5">
                {copy.offerSteps.map((step) => (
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
              <p className="text-xs text-white/75">{copy.offerNote}</p>
              <a
                href={LINKS.boutiqueExeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium text-[#18181B] bg-white hover:bg-[#F2F1ED] rounded-lg transition-colors min-h-[44px]"
              >
                <Download className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                <span>{copy.primaryCta}</span>
              </a>
              <button
                type="button"
                onClick={onRequestLicense}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium text-white border border-white/30 hover:bg-white/10 rounded-lg transition-colors min-h-[44px]"
              >
                <KeyRound className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                <span>{copy.secondaryCta}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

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
                  {activeScreenIdx + 1} / {copy.screens.length} —{' '}
                  {activeScreen.caption}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveScreenIdx(null)}
                aria-label={copy.screensCloseLabel}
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
                    (activeScreenIdx - 1 + copy.screens.length) %
                      copy.screens.length
                  )
                }
                aria-label={copy.screensPrevLabel}
                className="absolute start-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#18181B]/80 border border-white/15 text-white hover:bg-[#18181B] transition-colors"
              >
                <ChevronLeft className="w-5 h-5 rtl:rotate-180" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveScreenIdx((activeScreenIdx + 1) % copy.screens.length)
                }
                aria-label={copy.screensNextLabel}
                className="absolute end-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#18181B]/80 border border-white/15 text-white hover:bg-[#18181B] transition-colors"
              >
                <ChevronRight className="w-5 h-5 rtl:rotate-180" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
