import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Download,
  ExternalLink,
  KeyRound,
  Play,
} from 'lucide-react';
import {
  ASSETS,
  AppId,
  LINKS,
  Lang,
  SiteCopy,
} from '../data/translations';
import { InteractiveSuiteDemo } from '../components/InteractiveSuiteDemo';
import { ProductOrderForm } from '../components/ProductOrderForm';
import { ResilientImage } from '../components/ResilientImage';

interface BakeryPageProps {
  lang: Lang;
  copy: SiteCopy;
  initialFilter?: 'toutes' | AppId;
  onGoHome: () => void;
  onGoBoutique: () => void;
  onOpenVideo: (title: string, videoId: string, url: string) => void;
}

export function BakeryPage({
  lang,
  copy,
  initialFilter = 'toutes',
  onGoHome,
  onGoBoutique,
  onOpenVideo,
}: BakeryPageProps) {
  const [appFilter, setAppFilter] = useState<'toutes' | AppId>(initialFilter);
  const [activeDemoTab, setActiveDemoTab] = useState<AppId>('stock');
  const [installVideoPlaying, setInstallVideoPlaying] = useState(false);
  const [preselectedBakeryApp, setPreselectedBakeryApp] = useState<{
    id: AppId;
    nonce: number;
  } | null>(null);

  useEffect(() => {
    setAppFilter(initialFilter);
  }, [initialFilter]);

  const filteredApps = useMemo(() => {
    if (appFilter === 'toutes') return copy.appsSection.items;
    return copy.appsSection.items.filter((app) => app.id === appFilter);
  }, [appFilter, copy.appsSection.items]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleTryApp = (id: AppId) => {
    if (id === 'ventes') {
      onOpenVideo(
        copy.previewSection.ventes.title,
        LINKS.apps.ventes.shortId,
        LINKS.apps.ventes.shortUrl
      );
      return;
    }
    setActiveDemoTab(id);
    scrollToSection('apercu');
  };

  const handleRequestBakeryApp = (appId: AppId) => {
    setPreselectedBakeryApp({ id: appId, nonce: Date.now() });
    scrollToSection('commander-boulangerie');
  };

  return (
    <>
      {/* Focused Suite Boulangerie Hero */}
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
            <span className="text-[#18181B] font-medium">
              {copy.hero.bakeryCard.title}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#1F3A32] mb-3">
                {copy.appsSection.kicker}
              </p>
              <h1 className="font-display text-[clamp(2.2rem,4vw,3.4rem)] font-bold leading-[1.08] tracking-tight text-[#18181B] text-balance">
                {copy.appsSection.title}
              </h1>
              <p className="text-base md:text-lg text-[#52525B] leading-relaxed mt-5 max-w-xl">
                {copy.appsSection.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => scrollToSection('applications-boulangerie')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#1F3A32] hover:bg-[#172B25] rounded-lg transition-colors min-h-[44px]"
                >
                  <Download className="w-4 h-4" strokeWidth={1.75} />
                  <span>{copy.hero.bakeryCard.cta}</span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('commander-boulangerie')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#18181B] bg-white border border-[#E4E2DC] hover:bg-[#F2F1ED] rounded-lg transition-colors min-h-[44px]"
                >
                  <KeyRound
                    className="w-4 h-4 text-[#1F3A32]"
                    strokeWidth={1.75}
                  />
                  <span>{copy.appsSection.requestLicenseLabel}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[400px] rounded-xl overflow-hidden border border-[#E4E2DC] bg-[#F2F1ED]">
                <ResilientImage
                  src={ASSETS.hero}
                  alt={copy.hero.bakeryCard.title}
                  fallbackLabel={copy.hero.bakeryCard.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Android Applications */}
      <section
        id="applications-boulangerie"
        className="py-20 md:py-24 scroll-mt-16"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#18181B]">
              {copy.hero.bakeryCard.title}
            </h2>

            <div
              role="group"
              aria-label={copy.appsSection.kicker}
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F2F1ED] rounded-lg self-start md:self-auto"
            >
              {copy.appsSection.filters.map((item) => {
                const active = appFilter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setAppFilter(item.id)}
                    className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                      active
                        ? 'bg-white text-[#18181B] shadow-sm'
                        : 'text-[#52525B] hover:text-[#18181B]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {filteredApps.map((app) => {
              const links = LINKS.apps[app.id];
              const imageSrc = ASSETS[app.id];
              return (
                <article
                  key={app.id}
                  className={`bg-white border border-[#E4E2DC] rounded-xl overflow-hidden flex flex-col justify-between ${
                    appFilter !== 'toutes'
                      ? 'lg:col-span-3 lg:grid lg:grid-cols-12'
                      : ''
                  }`}
                >
                  <div
                    className={`aspect-[4/3] border-b border-[#E4E2DC] bg-[#F2F1ED] overflow-hidden ${
                      appFilter !== 'toutes'
                        ? 'lg:col-span-5 lg:aspect-auto lg:h-full lg:border-b-0 lg:border-e'
                        : ''
                    }`}
                  >
                    <ResilientImage
                      src={imageSrc}
                      alt={app.imageAlt}
                      fallbackLabel={app.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div
                    className={`flex flex-col justify-between flex-1 ${
                      appFilter !== 'toutes' ? 'lg:col-span-7' : ''
                    }`}
                  >
                    <div className="p-6">
                      <div className="text-xs text-[#71717A] mb-2">
                        {app.kicker}
                      </div>
                      <h3 className="font-display text-2xl font-semibold tracking-tight text-[#18181B]">
                        {app.number}. {app.name}
                      </h3>
                      <p className="text-sm text-[#52525B] leading-relaxed mt-3">
                        {app.summary}
                      </p>

                      <ul className="mt-5 space-y-2 text-sm text-[#18181B]">
                        {app.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <Check
                              className="w-4 h-4 text-[#1F3A32] shrink-0 mt-0.5"
                              strokeWidth={2}
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-6 pt-4 border-t border-[#E4E2DC] bg-[#FAFAF8] space-y-3">
                      <div className="text-xs text-[#52525B]">
                        {app.outcome}
                      </div>

                      <a
                        href={links.apkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium text-white bg-[#1F3A32] hover:bg-[#172B25] rounded-lg transition-colors min-h-[44px]"
                      >
                        <Download className="w-4 h-4" strokeWidth={1.75} />
                        {app.downloadLabel}
                      </a>

                      <button
                        type="button"
                        onClick={() => handleRequestBakeryApp(app.id)}
                        className="w-full inline-flex items-center justify-center gap-2 py-2 px-4 text-sm font-medium text-[#18181B] bg-white border border-[#E4E2DC] hover:bg-[#F2F1ED] rounded-lg transition-colors min-h-[40px]"
                      >
                        <KeyRound
                          className="w-4 h-4 text-[#1F3A32]"
                          strokeWidth={1.75}
                        />
                        {copy.appsSection.requestLicenseLabel}
                      </button>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <a
                          href={links.shortUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F3A32] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                        >
                          {app.youtubeDirectLabel}
                          <ExternalLink
                            className="w-3.5 h-3.5"
                            strokeWidth={1.75}
                          />
                        </a>

                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              onOpenVideo(
                                app.name,
                                links.shortId,
                                links.shortUrl
                              )
                            }
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#52525B] hover:text-[#18181B] whitespace-nowrap shrink-0"
                          >
                            <Play className="w-3.5 h-3.5" strokeWidth={2} />
                            {app.demoLabel}
                          </button>

                          {app.id !== 'ventes' && (
                            <button
                              type="button"
                              onClick={() => handleTryApp(app.id)}
                              className="text-xs font-medium text-[#52525B] hover:text-[#18181B] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
                            >
                              {app.tryLabel}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Simulator */}
      <InteractiveSuiteDemo
        lang={lang}
        copy={copy.previewSection}
        activeTab={activeDemoTab}
        onTabChange={setActiveDemoTab}
        onOpenVideo={onOpenVideo}
      />

      {/* APK Installation Guide */}
      <section
        id="installation"
        className="py-20 md:py-24 border-t border-[#E4E2DC] bg-white scroll-mt-16"
      >
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#52525B] mb-2">
              {copy.installSection.kicker}
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#18181B] text-balance">
              {copy.installSection.title}
            </h2>
            <p className="text-base text-[#52525B] leading-relaxed mt-4 max-w-2xl">
              {copy.installSection.subtitle}
            </p>

            <ol className="mt-8 divide-y divide-[#E4E2DC] border-t border-b border-[#E4E2DC]">
              {copy.installSection.steps.map((step) => (
                <li key={step.number} className="py-5 flex items-start gap-4">
                  <span className="font-mono text-sm font-medium text-[#1F3A32] tabular-nums shrink-0 mt-0.5">
                    {step.number}.
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#18181B]">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#52525B] leading-relaxed mt-1">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={LINKS.installShortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#18181B] bg-[#FAFAF8] border border-[#E4E2DC] hover:bg-[#F2F1ED] rounded-lg transition-colors min-h-[44px]"
              >
                {copy.installSection.watchOnYoutube}
                <ExternalLink className="w-4 h-4" strokeWidth={1.75} />
              </a>
              <p className="text-xs text-[#71717A] max-w-sm">
                {copy.installSection.note}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[300px] rounded-xl overflow-hidden border border-[#E4E2DC] bg-[#18181B]">
              <div className="aspect-[9/16] relative">
                {installVideoPlaying ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${LINKS.installShortId}?autoplay=1&rel=0`}
                    title={copy.installSection.videoTitle}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setInstallVideoPlaying(true)}
                    aria-label={copy.installSection.playOverlayLabel}
                    className="w-full h-full relative group text-start"
                  >
                    <ResilientImage
                      src={ASSETS.hero}
                      alt={copy.installSection.videoTitle}
                      fallbackLabel={copy.installSection.videoTitle}
                      className="w-full h-full object-cover opacity-75 group-hover:opacity-65 transition-opacity"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20 flex flex-col items-center justify-center p-6 text-center">
                      <span className="w-16 h-16 rounded-full bg-white text-[#1F3A32] inline-flex items-center justify-center group-hover:scale-105 transition-transform">
                        <Play
                          className="w-7 h-7 fill-[#1F3A32] ms-0.5"
                          strokeWidth={1.5}
                        />
                      </span>
                      <span className="mt-4 text-sm font-medium text-white max-w-[200px]">
                        {copy.installSection.videoTitle}
                      </span>
                    </div>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Suite Boulangerie Order Form */}
      <section className="py-20 md:py-24 border-t border-[#E4E2DC] bg-[#F2F1ED]/55">
        <div className="max-w-6xl mx-auto px-6">
          <ProductOrderForm
            id="commander-boulangerie"
            category="bakery"
            lang={lang}
            copy={copy.contactSection}
            appItems={copy.appsSection.items}
            preselectedBakeryApp={preselectedBakeryApp}
            surface="muted"
          />
        </div>
      </section>

      {/* Quiet cross-link to the other Intrimind product */}
      <section className="py-12 border-t border-[#E4E2DC] bg-white">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs text-[#71717A]">
              {copy.hero.boutiqueCard.meta}
            </div>
            <div className="font-display text-lg font-semibold text-[#18181B]">
              {copy.hero.boutiqueCard.title}
            </div>
          </div>
          <button
            type="button"
            onClick={onGoBoutique}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1F3A32] hover:underline underline-offset-4 w-fit"
          >
            <span>{copy.hero.boutiqueCard.cta}</span>
            <ArrowRight
              className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`}
              strokeWidth={1.75}
            />
          </button>
        </div>
      </section>
    </>
  );
}
