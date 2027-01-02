import { ArrowRight, Download, ExternalLink } from 'lucide-react';
import { ASSETS, LINKS, Lang, SiteCopy } from '../data/translations';
import { ResilientImage } from '../components/ResilientImage';
import { FaqSection } from '../components/FaqSection';

interface HomePageProps {
  lang: Lang;
  copy: SiteCopy;
  onNavigateBakery: () => void;
  onNavigateBoutique: () => void;
  onNavigateContact: () => void;
}

export function HomePage({
  lang,
  copy,
  onNavigateBakery,
  onNavigateBoutique,
  onNavigateContact,
}: HomePageProps) {
  return (
    <>
      {/* Editorial Intrimind Hero + 2 Flagship Product Gateways */}
      <section className="pt-12 pb-20 md:pt-20 md:pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#1F3A32] mb-4">
              {copy.hero.kicker}
            </p>
            <h1 className="font-display text-[clamp(2.4rem,4.6vw,4rem)] font-bold leading-[1.06] tracking-tight text-[#18181B] text-balance">
              {copy.hero.title}
            </h1>
            <p className="text-base md:text-lg text-[#52525B] leading-relaxed mt-6 max-w-2xl">
              {copy.hero.subtitle}
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Gateway 1: Suite Boulangerie */}
            <article className="group bg-white border border-[#E4E2DC] hover:border-[#1F3A32]/40 rounded-xl overflow-hidden flex flex-col justify-between transition-colors">
              <div>
                <button
                  type="button"
                  onClick={onNavigateBakery}
                  className="block w-full aspect-[16/10] border-b border-[#E4E2DC] bg-[#F2F1ED] overflow-hidden cursor-pointer"
                >
                  <ResilientImage
                    src={ASSETS.hero}
                    alt={copy.hero.bakeryCard.title}
                    fallbackLabel={copy.hero.bakeryCard.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>
                <div className="p-7 md:p-8">
                  <p className="text-xs font-medium text-[#71717A] mb-2">
                    {copy.hero.bakeryCard.meta}
                  </p>
                  <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#18181B]">
                    {copy.hero.bakeryCard.title}
                  </h2>
                  <p className="text-sm md:text-base text-[#52525B] leading-relaxed mt-3">
                    {copy.hero.bakeryCard.desc}
                  </p>
                </div>
              </div>
              <div className="px-7 md:px-8 pb-7 md:pb-8">
                <button
                  type="button"
                  onClick={onNavigateBakery}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#1F3A32] hover:bg-[#172B25] rounded-lg transition-colors min-h-[44px]"
                >
                  <span>{copy.hero.bakeryCard.cta}</span>
                  <ArrowRight
                    className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`}
                    strokeWidth={1.75}
                  />
                </button>
              </div>
            </article>

            {/* Gateway 2: Gestion Boutique */}
            <article className="group bg-white border border-[#E4E2DC] hover:border-[#1F3A32]/40 rounded-xl overflow-hidden flex flex-col justify-between transition-colors">
              <div>
                <button
                  type="button"
                  onClick={onNavigateBoutique}
                  className="block w-full aspect-[16/10] border-b border-[#E4E2DC] bg-[#F2F1ED] overflow-hidden cursor-pointer"
                >
                  <ResilientImage
                    src={ASSETS.boutiqueHero}
                    alt={copy.hero.boutiqueCard.title}
                    fallbackLabel={copy.hero.boutiqueCard.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>
                <div className="p-7 md:p-8">
                  <p className="text-xs font-medium text-[#1F3A32] mb-2">
                    {copy.hero.boutiqueCard.meta}
                  </p>
                  <button
                    type="button"
                    onClick={onNavigateBoutique}
                    className="text-start hover:text-[#1F3A32] transition-colors"
                  >
                    <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-inherit">
                      {copy.hero.boutiqueCard.title}
                    </h2>
                  </button>
                  <p className="text-sm md:text-base text-[#52525B] leading-relaxed mt-3">
                    {copy.hero.boutiqueCard.desc}
                  </p>
                </div>
              </div>
              <div className="px-7 md:px-8 pb-7 md:pb-8 space-y-3">
                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                  <a
                    href={LINKS.boutiqueExeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#1F3A32] hover:bg-[#172B25] rounded-lg transition-colors min-h-[44px]"
                  >
                    <Download className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                    <span>{copy.hero.boutiqueCard.downloadCta}</span>
                  </a>
                  <a
                    href={LINKS.boutiqueDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#18181B] bg-white border border-[#E4E2DC] hover:bg-[#F2F1ED] rounded-lg transition-colors min-h-[44px]"
                  >
                    <span>{copy.hero.boutiqueCard.demoCta}</span>
                    <ExternalLink
                      className="w-3.5 h-3.5 text-[#52525B] shrink-0"
                      strokeWidth={1.75}
                    />
                  </a>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-1">
                  <a
                    href={LINKS.boutiqueCloudUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52525B] hover:text-[#1F3A32] hover:underline underline-offset-4"
                  >
                    <span>{copy.hero.boutiqueCard.cloudLoginCta}</span>
                    <ArrowRight
                      className={`w-3.5 h-3.5 ${lang === 'ar' ? 'rotate-180' : ''}`}
                      strokeWidth={1.75}
                    />
                  </a>
                  <button
                    type="button"
                    onClick={onNavigateBoutique}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#1F3A32] hover:underline underline-offset-4"
                  >
                    <span>{copy.hero.boutiqueCard.cta}</span>
                    <ArrowRight
                      className={`w-3.5 h-3.5 ${lang === 'ar' ? 'rotate-180' : ''}`}
                      strokeWidth={1.75}
                    />
                  </button>
                </div>
              </div>
            </article>
          </div>

          <p className="mt-8 text-xs text-[#71717A]">{copy.hero.footnote}</p>
        </div>
      </section>

      {/* Intrimind Principles */}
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
                <p className="text-sm md:text-base text-[#52525B] leading-relaxed mt-2.5">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Shared FAQ */}
      <FaqSection copy={copy.faqSection} />

      {/* Quiet final contact band */}
      <section className="py-16 md:py-20 border-t border-[#E4E2DC] bg-white">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#18181B] text-balance">
              {copy.contactSection.title}
            </h2>
            <p className="text-sm md:text-base text-[#52525B] mt-2 leading-relaxed">
              {copy.contactSection.directPhoneLabel} ·{' '}
              {copy.contactSection.whatsappLabel} ·{' '}
              {copy.contactSection.telegramLabel}
            </p>
          </div>
          <button
            type="button"
            onClick={onNavigateContact}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#1F3A32] hover:bg-[#172B25] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
          >
            <span>{copy.nav.contact}</span>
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
