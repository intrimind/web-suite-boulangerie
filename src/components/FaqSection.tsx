import { ChevronDown } from 'lucide-react';
import { SiteCopy } from '../data/translations';

interface FaqSectionProps {
  copy: SiteCopy['faqSection'];
}

export function FaqSection({ copy }: FaqSectionProps) {
  return (
    <section
      id="faq"
      className="py-20 md:py-24 border-t border-[#E4E2DC] bg-[#F2F1ED]/55 scroll-mt-16"
    >
      <div className="max-w-4xl mx-auto px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-[#52525B] mb-2">
            {copy.kicker}
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#18181B] text-balance">
            {copy.title}
          </h2>
          <p className="text-sm md:text-base text-[#52525B] leading-relaxed mt-3">
            {copy.subtitle}
          </p>
        </div>

        <div className="bg-white border border-[#E4E2DC] rounded-xl divide-y divide-[#E4E2DC]">
          {copy.items.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex items-center justify-between gap-4 px-5 py-4 md:px-6 md:py-5 cursor-pointer list-none text-start [&::-webkit-details-marker]:hidden">
                <span className="font-display text-base md:text-lg font-semibold text-[#18181B] group-hover:text-[#1F3A32] transition-colors">
                  {item.q}
                </span>
                <ChevronDown
                  className="w-5 h-5 text-[#71717A] shrink-0 transition-transform duration-200 group-open:rotate-180 group-open:text-[#1F3A32]"
                  strokeWidth={1.75}
                />
              </summary>
              <div className="px-5 pb-5 md:px-6 md:pb-6 -mt-1">
                <p className="text-sm md:text-base text-[#52525B] leading-relaxed">
                  {item.a}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
