import { useEffect, useState } from 'react';
import { Header, PageRoute } from './components/Header';
import { VideoModal } from './components/VideoModal';
import { HomePage } from './pages/HomePage';
import { BakeryPage } from './pages/BakeryPage';
import { BoutiquePage } from './pages/BoutiquePage';
import { ContactPage } from './pages/ContactPage';
import { AppId, LINKS, Lang, TRANSLATIONS } from './data/translations';

interface ActiveVideo {
  title: string;
  videoId: string;
  externalUrl: string;
}

const ROUTE_HASHES: Record<PageRoute, string> = {
  home: '#/',
  boulangerie: '#/suite-boulangerie',
  boutique: '#/gestion-boutique',
  contact: '#/contact',
};

function parseRouteFromHash(): PageRoute {
  const hash = window.location.hash.replace(/^#/, '').split('?')[0];
  if (hash === '/suite-boulangerie' || hash === 'suite-boulangerie') {
    return 'boulangerie';
  }
  if (hash === '/gestion-boutique' || hash === 'gestion-boutique') {
    return 'boutique';
  }
  if (hash === '/contact' || hash === 'contact') {
    return 'contact';
  }
  return 'home';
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
  const [route, setRoute] = useState<PageRoute>(() => parseRouteFromHash());
  const [bakeryFilter, setBakeryFilter] = useState<'toutes' | AppId>('toutes');
  const [activeVideo, setActiveVideo] = useState<ActiveVideo | null>(null);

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

  useEffect(() => {
    const titleByRoute: Record<PageRoute, string> = {
      home: copy.pageTitle,
      boulangerie: `${copy.hero.bakeryCard.title} — Intrimind`,
      boutique: `${copy.hero.boutiqueCard.title} — Intrimind`,
      contact: `${copy.nav.contact} — Intrimind`,
    };
    document.title = titleByRoute[route];
  }, [route, copy.pageTitle, copy.hero.bakeryCard.title, copy.hero.boutiqueCard.title, copy.nav.contact]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (
    nextRoute: PageRoute,
    opts?: { bakeryFilter?: 'toutes' | AppId; anchorId?: string }
  ) => {
    if (opts?.bakeryFilter) {
      setBakeryFilter(opts.bakeryFilter);
    } else if (nextRoute === 'boulangerie' && !opts?.anchorId) {
      setBakeryFilter('toutes');
    }

    const nextHash = ROUTE_HASHES[nextRoute];
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    setRoute(nextRoute);

    if (opts?.anchorId) {
      const targetId = opts.anchorId;
      window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'fr' ? 'ar' : 'fr'));
  };

  const handleOpenVideo = (title: string, videoId: string, url: string) => {
    setActiveVideo({ title, videoId, externalUrl: url });
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#18181B]">
      <Header
        lang={lang}
        copy={copy.nav}
        currentRoute={route}
        onToggleLang={handleToggleLang}
        onNavigate={navigate}
      />

      <main className="flex-1">
        {route === 'home' && (
          <HomePage
            lang={lang}
            copy={copy}
            onNavigateBakery={() => navigate('boulangerie')}
            onNavigateBoutique={() => navigate('boutique')}
            onNavigateContact={() => navigate('contact')}
          />
        )}

        {route === 'boulangerie' && (
          <BakeryPage
            lang={lang}
            copy={copy}
            initialFilter={bakeryFilter}
            onGoHome={() => navigate('home')}
            onGoBoutique={() => navigate('boutique')}
            onOpenVideo={handleOpenVideo}
          />
        )}

        {route === 'boutique' && (
          <BoutiquePage
            lang={lang}
            copy={copy}
            onGoHome={() => navigate('home')}
            onGoBakery={() => navigate('boulangerie')}
            onGoContact={() => navigate('contact')}
          />
        )}

        {route === 'contact' && (
          <ContactPage
            lang={lang}
            copy={copy}
            onGoHome={() => navigate('home')}
            onGoBakeryOrder={() =>
              navigate('boulangerie', { anchorId: 'commander-boulangerie' })
            }
            onGoBoutiqueOrder={() =>
              navigate('boutique', { anchorId: 'commander-boutique' })
            }
          />
        )}
      </main>

      {/* Clean multi-page footer */}
      <footer className="border-t border-[#E4E2DC] bg-white py-12">
        <div className="max-w-6xl mx-auto px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <button
                type="button"
                onClick={() => navigate('home')}
                dir="ltr"
                className="font-display text-lg font-bold text-[#18181B]"
              >
                Intrimind
              </button>
              <p className="text-xs text-[#71717A] mt-1">
                {copy.footer.tagline}
              </p>
            </div>

            <nav
              aria-label={copy.nav.mainNavLabel}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#52525B]"
            >
              <button
                type="button"
                onClick={() => navigate('home')}
                className="hover:text-[#18181B] transition-colors"
              >
                {copy.nav.home}
              </button>
              <button
                type="button"
                onClick={() => navigate('boulangerie')}
                className="hover:text-[#18181B] transition-colors"
              >
                {copy.hero.bakeryCard.title}
              </button>
              <button
                type="button"
                onClick={() => navigate('boutique')}
                className="hover:text-[#18181B] transition-colors"
              >
                {copy.hero.boutiqueCard.title}
              </button>
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="hover:text-[#18181B] transition-colors"
              >
                {copy.nav.contact}
              </button>
            </nav>
          </div>

          <div className="pt-6 border-t border-[#E4E2DC] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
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
