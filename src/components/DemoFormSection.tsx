import { FormEvent, useEffect, useState } from 'react';
import { Check, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { LINKS, Lang, OrderProductId, SiteCopy } from '../data/translations';

interface DemoFormSectionProps {
  lang: Lang;
  copy: SiteCopy['contactSection'];
  appItems: SiteCopy['appsSection']['items'];
  preselectedProductId: OrderProductId | null;
}

interface FormErrors {
  fullName?: string;
  bakeryName?: string;
  phone?: string;
  apps?: string;
}

export function DemoFormSection({
  lang,
  copy,
  appItems,
  preselectedProductId,
}: DemoFormSectionProps) {
  const [fullName, setFullName] = useState('');
  const [bakeryName, setBakeryName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<OrderProductId[]>([
    'stock',
    'salaire',
    'ventes',
  ]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<{
    fullName: string;
    bakeryName: string;
    phone: string;
    products: string[];
    message: string;
  } | null>(null);

  useEffect(() => {
    if (!preselectedProductId) return;
    if (preselectedProductId === 'boutique') {
      setSelectedProducts(['boutique']);
    } else {
      setSelectedProducts((prev) => {
        const withoutBoutique = prev.filter((id) => id !== 'boutique');
        return withoutBoutique.includes(preselectedProductId)
          ? withoutBoutique
          : [...withoutBoutique, preselectedProductId];
      });
    }
  }, [preselectedProductId]);

  const toggleProduct = (id: OrderProductId) => {
    setSelectedProducts((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setErrors((prev) => ({ ...prev, apps: undefined }));
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!fullName.trim()) next.fullName = copy.errName;
    if (!bakeryName.trim()) next.bakeryName = copy.errBakery;
    const cleanPhone = phone.replace(/[\s.-]/g, '');
    if (!/^\+?\d{9,15}$/.test(cleanPhone)) next.phone = copy.errPhone;
    if (selectedProducts.length === 0) next.apps = copy.errApps;
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    const chosenNames: string[] = [];
    appItems.forEach((a) => {
      if (selectedProducts.includes(a.id)) chosenNames.push(a.name);
    });
    if (selectedProducts.includes('boutique')) {
      chosenNames.push(copy.boutiqueOptionLabel);
    }

    setSubmitted({
      fullName: fullName.trim(),
      bakeryName: bakeryName.trim(),
      phone: phone.trim(),
      products: chosenNames,
      message: message.trim(),
    });
  };

  const formattedOrderMessage = submitted
    ? lang === 'ar'
      ? [
          'السلام عليكم Intrimind،',
          `الاسم: ${submitted.fullName}`,
          `المحل / المخبزة: ${submitted.bakeryName}`,
          `الهاتف: ${submitted.phone}`,
          `البرامج المطلوبة: ${submitted.products.join('، ')}`,
          submitted.message ? `ملاحظة: ${submitted.message}` : '',
        ]
          .filter(Boolean)
          .join('\n')
      : [
          'Bonjour Intrimind,',
          `Nom : ${submitted.fullName}`,
          `Commerce : ${submitted.bakeryName}`,
          `Téléphone : ${submitted.phone}`,
          `Logiciels : ${submitted.products.join(', ')}`,
          submitted.message ? `Message : ${submitted.message}` : '',
        ]
          .filter(Boolean)
          .join('\n')
    : '';

  const whatsappHref = `${LINKS.whatsappUrl}?text=${encodeURIComponent(formattedOrderMessage)}`;
  const telegramHref = `${LINKS.telegram}?text=${encodeURIComponent(formattedOrderMessage)}`;
  const emailHref = submitted
    ? `mailto:${LINKS.email}?subject=${encodeURIComponent(copy.emailSubject(submitted.bakeryName))}&body=${encodeURIComponent(formattedOrderMessage)}`
    : `mailto:${LINKS.email}`;

  const showDeviceHint = selectedProducts.includes('boutique');

  return (
    <section
      id="contact"
      className="py-20 md:py-24 border-t border-[#E4E2DC] bg-[#FAFAF8]"
    >
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Direct contact details column */}
        <div className="lg:col-span-5">
          <p className="text-sm font-medium text-[#52525B] mb-2">
            {copy.kicker}
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#18181B] text-balance">
            {copy.title}
          </h2>
          <p className="text-base text-[#52525B] leading-relaxed mt-4">
            {copy.subtitle}
          </p>

          <div className="mt-8 pt-8 border-t border-[#E4E2DC] space-y-5">
            <div className="flex items-start gap-3">
              <Phone
                className="w-5 h-5 text-[#1F3A32] shrink-0 mt-0.5"
                strokeWidth={1.75}
              />
              <div>
                <div className="text-xs font-medium text-[#71717A] mb-1">
                  {copy.directPhoneLabel}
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
                  {copy.whatsappLabel}
                </div>
                <a
                  href={LINKS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="font-mono text-lg font-medium tabular-nums text-[#1F3A32] hover:underline underline-offset-4 w-fit inline-block"
                >
                  {copy.whatsappAction}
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
                  {copy.telegramLabel}
                </div>
                <a
                  href={LINKS.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-base font-medium text-[#1F3A32] hover:underline underline-offset-4"
                >
                  {copy.telegramAction}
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
                  {copy.emailLabel}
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

        {/* Order form */}
        <div className="lg:col-span-7 bg-white border border-[#E4E2DC] rounded-xl p-6 md:p-8">
          <h3 className="font-display text-xl font-semibold text-[#18181B] mb-5">
            {copy.formTitle}
          </h3>

          {submitted ? (
            <div className="py-6 space-y-5">
              <div className="w-11 h-11 rounded-full bg-[#E9EEEB] text-[#1F3A32] inline-flex items-center justify-center">
                <Check className="w-5 h-5" strokeWidth={2} />
              </div>
              <div className="space-y-2">
                <h4 className="font-display text-2xl font-semibold text-[#18181B]">
                  {copy.sentTitle}
                </h4>
                <p className="text-sm text-[#52525B] leading-relaxed max-w-lg">
                  {copy.sentText(submitted.fullName, submitted.bakeryName)}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-[#FAFAF8] border border-[#E4E2DC]">
                <div className="text-xs font-medium text-[#71717A] mb-2">
                  {copy.summaryLabel}
                </div>
                <pre className="text-xs text-[#18181B] whitespace-pre-wrap font-sans leading-relaxed">
                  {formattedOrderMessage}
                </pre>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1F3A32] hover:bg-[#172B25] rounded-lg transition-colors min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
                  {copy.sentWhatsappBtn}
                </a>
                <a
                  href={telegramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#18181B] bg-[#FAFAF8] border border-[#E4E2DC] hover:bg-[#F2F1ED] rounded-lg transition-colors min-h-[44px]"
                >
                  <Send className="w-4 h-4" strokeWidth={1.75} />
                  {copy.sentTelegramBtn}
                </a>
                <a
                  href={emailHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#18181B] bg-[#FAFAF8] border border-[#E4E2DC] hover:bg-[#F2F1ED] rounded-lg transition-colors min-h-[44px]"
                >
                  <Mail className="w-4 h-4" strokeWidth={1.75} />
                  {copy.sentEmailBtn}
                </a>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="text-xs font-medium text-[#52525B] hover:text-[#18181B] underline underline-offset-4"
                >
                  {copy.newMsgBtn}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-medium text-[#18181B] mb-1.5"
                  >
                    {copy.fullName}
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    placeholder={copy.fullNamePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-[#E4E2DC] rounded-lg text-[#18181B] placeholder:text-[#71717A]/70 focus:bg-white transition-colors"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-[#991B1B] mt-1">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="bakeryName"
                    className="block text-sm font-medium text-[#18181B] mb-1.5"
                  >
                    {copy.bakeryName}
                  </label>
                  <input
                    id="bakeryName"
                    type="text"
                    value={bakeryName}
                    onChange={(e) => {
                      setBakeryName(e.target.value);
                      setErrors((prev) => ({ ...prev, bakeryName: undefined }));
                    }}
                    placeholder={copy.bakeryNamePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-[#E4E2DC] rounded-lg text-[#18181B] placeholder:text-[#71717A]/70 focus:bg-white transition-colors"
                  />
                  {errors.bakeryName && (
                    <p className="text-xs text-[#991B1B] mt-1">
                      {errors.bakeryName}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="buyerPhone"
                  className="block text-sm font-medium text-[#18181B] mb-1.5"
                >
                  {copy.phone}
                </label>
                <input
                  id="buyerPhone"
                  type="tel"
                  dir="ltr"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  placeholder={copy.phonePlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-[#FAFAF8] border border-[#E4E2DC] rounded-lg text-[#18181B] placeholder:text-[#71717A]/70 focus:bg-white transition-colors text-start"
                />
                {errors.phone && (
                  <p className="text-xs text-[#991B1B] mt-1">{errors.phone}</p>
                )}
              </div>

              <fieldset className="space-y-3">
                <legend className="text-sm font-medium text-[#18181B]">
                  {copy.selectedProductsLabel}
                </legend>

                <div className="space-y-2">
                  <div className="text-xs text-[#71717A]">
                    {copy.bakeryGroupLabel}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {appItems.map((app) => {
                      const checked = selectedProducts.includes(app.id);
                      return (
                        <label
                          key={app.id}
                          className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border text-sm cursor-pointer transition-colors ${
                            checked
                              ? 'bg-[#E9EEEB] border-[#1F3A32]/35 text-[#18181B]'
                              : 'bg-[#FAFAF8] border-[#E4E2DC] text-[#52525B] hover:bg-[#F2F1ED]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleProduct(app.id)}
                            className="w-4 h-4 accent-[#1F3A32]"
                          />
                          <span className="truncate">{app.name}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  <div className="text-xs text-[#71717A]">
                    {copy.boutiqueGroupLabel}
                  </div>
                  <label
                    className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border text-sm cursor-pointer transition-colors ${
                      selectedProducts.includes('boutique')
                        ? 'bg-[#E9EEEB] border-[#1F3A32]/35 text-[#18181B]'
                        : 'bg-[#FAFAF8] border-[#E4E2DC] text-[#52525B] hover:bg-[#F2F1ED]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selectedProducts.includes('boutique')}
                      onChange={() => toggleProduct('boutique')}
                      className="w-4 h-4 accent-[#1F3A32]"
                    />
                    <span>{copy.boutiqueOptionLabel}</span>
                  </label>
                </div>

                {errors.apps && (
                  <p className="text-xs text-[#991B1B] mt-1">{errors.apps}</p>
                )}
              </fieldset>

              <div>
                <label
                  htmlFor="buyerMessage"
                  className="block text-sm font-medium text-[#18181B] mb-1.5"
                >
                  {copy.messageLabel}
                </label>
                {showDeviceHint && (
                  <p className="text-xs text-[#1F3A32] mb-1.5">
                    {copy.deviceCodeHint}
                  </p>
                )}
                <textarea
                  id="buyerMessage"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={copy.messagePlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAF8] border border-[#E4E2DC] rounded-lg text-[#18181B] placeholder:text-[#71717A]/70 focus:bg-white transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 text-sm font-medium text-white bg-[#1F3A32] hover:bg-[#172B25] rounded-lg transition-colors min-h-[44px]"
              >
                {copy.submitBtn}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
