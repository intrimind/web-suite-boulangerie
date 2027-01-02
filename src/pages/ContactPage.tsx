import { ArrowLeft, ArrowRight, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { LINKS, Lang, SiteCopy } from '../data/translations';

interface ContactPageProps {
  lang: Lang;
  copy: SiteCopy;
  onGoHome: () => void;
  onGoBakeryOrder: () => void;
  onGoBoutiqueOrder: () => void;
}

export function ContactPage({
  lang,
  copy,
  onGoHome,
  onGoBakeryOrder,
  onGoBoutiqueOrder,
}: ContactPageProps) {
  const c = copy.contactSection;

  return (
    <section className="pt-8 pb-20 md:pt-10 md:pb-24">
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
          <span className="text-[#18181B] font-medium">{copy.nav.contact}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#1F3A32] mb-3">
              {c.kicker}
            </p>
            <h1 className="font-display text-[clamp(2.2rem,4vw,3.3rem)] font-bold leading-[1.08] tracking-tight text-[#18181B] text-balance">
              {c.title}
            </h1>
            <p className="text-base text-[#52525B] leading-relaxed mt-4 max-w-xl">
              {c.subtitle}
            </p>

            <div className="mt-10 pt-8 border-t border-[#E4E2DC] grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex items-start gap-3">
                <Phone
                  className="w-5 h-5 text-[#1F3A32] shrink-0 mt-0.5"
                  strokeWidth={1.75}
                />
                <div>
                  <div className="text-xs font-medium text-[#71717A] mb-1">
                    {c.directPhoneLabel}
                  </div>
                  <div className="flex flex-col gap-1">
                    <a
                      href={LINKS.phone1Href}
                      dir="ltr"
                      className="font-mono text-lg font-medium tabular-nums text-[#18181B] hover:text-[#1F3A32] transition-colors w-fit"
                    >
                      {LINKS.phone1Display}
                    </a>
                    <a
                      href={LINKS.phone2Href}
                      dir="ltr"
                      className="font-mono text-lg font-medium tabular-nums text-[#18181B] hover:text-[#1F3A32] transition-colors w-fit"
                    >
                      {LINKS.phone2Display}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle
                  className="w-5 h-5 text-[#1F3A32] shrink-0 mt-0.5"
                  strokeWidth={1.75}
                />
                <div>
                  <div className="text-xs font-medium text-[#71717A] mb-1">
                    {c.whatsappLabel}
                  </div>
                  <a
                    href={LINKS.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="font-mono text-lg font-medium tabular-nums text-[#1F3A32] hover:underline underline-offset-4 w-fit inline-block"
                  >
                    {c.whatsappAction}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Send
                  className="w-5 h-5 text-[#1F3A32] shrink-0 mt-0.5"
                  strokeWidth={1.75}
                />
                <div>
                  <div className="text-xs font-medium text-[#71717A] mb-1">
                    {c.telegramLabel}
                  </div>
                  <a
                    href={LINKS.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-base font-medium text-[#1F3A32] hover:underline underline-offset-4"
                  >
                    {c.telegramAction}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  className="w-5 h-5 text-[#1F3A32] shrink-0 mt-0.5"
                  strokeWidth={1.75}
                />
                <div>
                  <div className="text-xs font-medium text-[#71717A] mb-1">
                    {c.emailLabel}
                  </div>
                  <a
                    href={`mailto:${LINKS.email}`}
                    dir="ltr"
                    className="text-base font-medium text-[#18181B] hover:text-[#1F3A32] transition-colors"
                  >
                    {LINKS.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Clear product-specific form destinations */}
          <div className="lg:col-span-6 space-y-4 lg:pt-6">
            <div className="text-sm font-medium text-[#52525B]">
              {c.formSubtitle}
            </div>

            <button
              type="button"
              onClick={onGoBakeryOrder}
              className="w-full bg-white border border-[#E4E2DC] hover:border-[#1F3A32]/40 rounded-xl p-6 text-start transition-colors flex items-center justify-between gap-4"
            >
              <div>
                <div className="text-xs text-[#71717A] mb-1">
                  {c.tabs.bakerySub}
                </div>
                <div className="font-display text-xl font-semibold text-[#18181B]">
                  {c.bakery.formTitle}
                </div>
              </div>
              <ArrowRight
                className={`w-5 h-5 text-[#1F3A32] shrink-0 ${
                  lang === 'ar' ? 'rotate-180' : ''
                }`}
                strokeWidth={1.75}
              />
            </button>

            <button
              type="button"
              onClick={onGoBoutiqueOrder}
              className="w-full bg-white border border-[#E4E2DC] hover:border-[#1F3A32]/40 rounded-xl p-6 text-start transition-colors flex items-center justify-between gap-4"
            >
              <div>
                <div className="text-xs text-[#1F3A32] font-medium mb-1">
                  {c.tabs.boutiqueSub}
                </div>
                <div className="font-display text-xl font-semibold text-[#18181B]">
                  {c.boutique.formTitle}
                </div>
              </div>
              <ArrowRight
                className={`w-5 h-5 text-[#1F3A32] shrink-0 ${
                  lang === 'ar' ? 'rotate-180' : ''
                }`}
                strokeWidth={1.75}
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
