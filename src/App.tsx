import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Download,
  ExternalLink,
  Play,
} from 'lucide-react';
import { Header } from './components/Header';
import { InteractiveSuiteDemo } from './components/InteractiveSuiteDemo';
import { DemoFormSection } from './components/DemoFormSection';
import { GestionBoutiqueSection } from './components/GestionBoutiqueSection';
import { ResilientImage } from './components/ResilientImage';
import { VideoModal } from './components/VideoModal';
import {
  ASSETS,
  AppId,
  LINKS,
  Lang,
  OrderProductId,
  TRANSLATIONS,
} from './data/translations';

interface ActiveVideo {
  title: string;
  videoId: string;
  externalUrl: string;
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = window.localStorage.getItem('intrimind_lang');
      return saved === 'ar' ? 'ar' : 'fr';
    } catch {
      return 'fr';
    }
  });
  const [appFilter, setAppFilter] = useState<'toutes' | AppId>('toutes');
  const [activeDemoTab, setActiveDemoTab] = useState<AppId>('stock');
  const [preselectedProductId, setPreselectedProductId] =
    useState<OrderProductId | null>(null);
  const [activeVideo, setActiveVideo] = useState<ActiveVideo | null>(null);
  const [installVideoPlaying, setInstallVideoPlaying] = useState(false);

  const copy = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem('intrimind_lang', lang);
    } catch {
      // Ignore storage failures
    }
  }, [lang]);

  const filteredApps = useMemo(() => {
    if (appFilter === 'toutes') return copy.appsSection.items;
    return copy.appsSection.items.filter((app) => app.id === appFilter);
  }, [appFilter, copy.appsSection.items]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'fr' ? 'ar' : 'fr'));
  };

  const handleSelectBakery = (appId?: AppId) => {
    if (appId) {
      setAppFilter(appId);
    } else {
      setAppFilter('toutes');
    }
    scrollToSection('boulangerie');
  };

  const handleSelectBoutique = () => {
    scrollToSection('gestion-boutique');
  };

  const handleTryApp = (id: AppId) => {
    if (id === 'ventes') {
      setActiveVideo({
        title: copy.previewSection.ventes.title,
        videoId: LINKS.apps.ventes.shortId,
        externalUrl: LINKS.apps.ventes.shortUrl,
      });
      return;
    }
    setActiveDemoTab(id);
    scrollToSection('apercu');
  };

  const handleOpenVideo = (title: string, videoId: string, url: string) => {
    setActiveVideo({ title, videoId, externalUrl: url });
  };

  const handleRequestBoutiqueLicense = () => {
    setPreselectedProductId('boutique');
    scrollToSection('contact');
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAFAF8] text-[#18181B]">
      <Header
        lang={lang}
        copy={copy.nav}
        onToggleLang={handleToggleLang}
        onSelectBakery={handleSelectBakery}
        onSelectBoutique={handleSelectBoutique}
        onContactClick={() => {
          setPreselectedProductId(null);
          scrollToSection('contact');
        }}
      />

      <main>
        {/* Unified Intrimind Hero — Clear 2-product hub */}
        <section className="pt-12 pb-16 md:pt-16 md:pb-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-[#52525B] mb-4">
                {copy.hero.kicker}
              </p>
              <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#18181B] text-balance">
                {copy.hero.title}
              </h1>
              <p className="text-base md:text-lg text-[#52525B] leading-relaxed mt-5 max-w-2xl">
                {copy.hero.subtitle}
              </p>
            </div>

            {/* Two clearly separated flagship product cards */}
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              {/* Product 1: Suite Boulangerie */}
              <article className="bg-white border border-[#E4E2DC] rounded-xl overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="aspect-[16/9] border-b border-[#E4E2DC] bg-[#F2F1ED] overflow-hidden">
                    <ResilientImage
                      src={ASSETS.hero}
                      alt={copy.hero.bakeryCard.title}
                      fallbackLabel={copy.hero.bakeryCard.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 md:p-7">
                    <div className="text-xs text-[#71717A] mb-2">
                      {copy.hero.bakeryCard.meta}
                    </div>
                    <h2 className="font-display text-2xl font-semibold tracking-tight text-[#18181B]">
                      {copy.hero.bakeryCard.title}
                    </h2>
                    <p className="text-sm text-[#52525B] leading-relaxed mt-2">
                      {copy.hero.bakeryCard.desc}
                    </p>
                  </div>
                </div>
                <div className="px-6 md:px-7 pb-6">
                  <button
                    type="button"
                    onClick={() => handleSelectBakery()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1F3A32] hover:bg-[#172B25] rounded-lg transition-colors min-h-[44px]"
                  >
                    <span>{copy.hero.bakeryCard.cta}</span>
                    <ArrowRight
                      className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`}
                      strokeWidth={1.75}
                    />
                  </button>
                </div>
              </article>

              {/* Product 2: Gestion Boutique */}
              <article className="bg-white border border-[#E4E2DC] rounded-xl overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="aspect-[16/9] border-b border-[#E4E2DC] bg-[#F2F1ED] overflow-hidden">
                    <ResilientImage
                      src={ASSETS.boutiqueHero}
                      alt={copy.hero.boutiqueCard.title}
                      fallbackLabel={copy.hero.boutiqueCard.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 md:p-7">
                    <div className="text-xs text-[#1F3A32] font-medium mb-2">
                      {copy.hero.boutiqueCard.meta}
                    </div>
                    <h2 className="font-display text-2xl font-semibold tracking-tight text-[#18181B]">
                      {copy.hero.boutiqueCard.title}
                    </h2>
                    <p className="text-sm text-[#52525B] leading-relaxed mt-2">
                      {copy.hero.boutiqueCard.desc}
                    </p>
                  </div>
                </div>
                <div className="px-6 md:px-7 pb-6">
                  <button
                    type="button"
                    onClick={handleSelectBoutique}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1F3A32] hover:bg-[#172B25] rounded-lg transition-colors min-h-[44px]"
                  >
                    <span>{copy.hero.boutiqueCard.cta}</span>
                    <ArrowRight
                      className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`}
                      strokeWidth={1.75}
                    />
                  </button>
                </div>
              </article>
            </div>

            <p className="mt-8 text-xs text-[#71717A]">{copy.hero.footnote}</p>
          </div>
        </section>

        {/* PRODUCT 1: Suite Boulangerie (Android) */}
        <section
          id="boulangerie"
          className="py-20 md:py-24 border-t border-[#E4E2DC]"
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#1F3A32] mb-2">
                  {copy.appsSection.kicker}
                </p>
                <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#18181B] text-balance">
                  {copy.appsSection.title}
                </h2>
                <p className="text-sm md:text-base text-[#52525B] mt-3">
                  {copy.appsSection.subtitle}
                </p>
              </div>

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
                                handleOpenVideo(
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

        {/* Interactive bilingual simulator for Suite Boulangerie */}
        <InteractiveSuiteDemo
          lang={lang}
          copy={copy.previewSection}
          activeTab={activeDemoTab}
          onTabChange={setActiveDemoTab}
          onOpenVideo={handleOpenVideo}
        />

        {/* Video Guide: Install Android APKs outside Play Store */}
        <section
          id="installation"
          className="py-20 md:py-24 border-t border-[#E4E2DC] bg-white"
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

        {/* PRODUCT 2: Gestion Boutique (Windows) — Clearly separated */}
        <GestionBoutiqueSection
          copy={copy.boutiqueSection}
          onRequestLicense={handleRequestBoutiqueLicense}
        />

        {/* Shared Intrimind philosophy */}
        <section className="py-20 md:py-24 border-t border-[#E4E2DC] bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-2xl mb-12">
              <p className="text-sm font-medium text-[#52525B] mb-2">
                {copy.benefitsSection.kicker}
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#18181B] text-balance">
                {copy.benefitsSection.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {copy.benefitsSection.items.map((item) => (
                <article
                  key={item.number}
                  className="bg-[#FAFAF8] border border-[#E4E2DC] rounded-xl p-6 md:p-8"
                >
                  <h3 className="font-display text-xl font-semibold text-[#18181B]">
                    {item.number}. {item.title}
                  </h3>
                  <p className="text-sm text-[#52525B] leading-relaxed mt-2.5">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact & Order section */}
        <DemoFormSection
          lang={lang}
          copy={copy.contactSection}
          appItems={copy.appsSection.items}
          preselectedProductId={preselectedProductId}
        />
      </main>

      {/* Quiet bilingual footer */}
      <footer className="border-t border-[#E4E2DC] bg-white py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <a
              href="#top"
              dir="ltr"
              className="font-display text-lg font-bold text-[#18181B]"
            >
              Intrimind
            </a>
            <p className="text-xs text-[#71717A] mt-1">{copy.footer.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#52525B]">
            <a
              href={LINKS.phone1Href}
              dir="ltr"
              className="font-mono tabular-nums hover:text-[#18181B]"
            >
              {LINKS.phone1Display}
            </a>
            <span aria-hidden="true" className="text-[#E4E2DC]">
              ·
            </span>
            <a
              href={LINKS.phone2Href}
              dir="ltr"
              className="font-mono tabular-nums hover:text-[#18181B]"
            >
              {LINKS.phone2Display}
            </a>
            <span aria-hidden="true" className="text-[#E4E2DC]">
              ·
            </span>
            <a
              href={LINKS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#18181B]"
            >
              WhatsApp
            </a>
            <span aria-hidden="true" className="text-[#E4E2DC]">
              ·
            </span>
            <a
              href={LINKS.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#18181B]"
            >
              Telegram
            </a>
            <span aria-hidden="true" className="text-[#E4E2DC]">
              ·
            </span>
            <a
              href={`mailto:${LINKS.email}`}
              dir="ltr"
              className="hover:text-[#18181B]"
            >
              {LINKS.email}
            </a>
          </div>

          <p className="text-xs text-[#71717A]">{copy.footer.copyright}</p>
        </div>
      </footer>

      <VideoModal
        isOpen={Boolean(activeVideo)}
        title={activeVideo?.title || ''}
        videoId={activeVideo?.videoId || ''}
        externalUrl={activeVideo?.externalUrl || ''}
        closeLabel={copy.videoModal.close}
        openYoutubeLabel={copy.videoModal.openYoutube}
        onClose={() => setActiveVideo(null)}
      />
    </div>
  );
}
