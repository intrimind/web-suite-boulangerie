import { FormEvent, useEffect, useState } from 'react';
import { Check, Copy, Mail, MessageCircle, Send } from 'lucide-react';
import { AppId, LINKS, Lang, SiteCopy } from '../data/translations';

interface ProductOrderFormProps {
  id: string;
  category: 'bakery' | 'boutique';
  lang: Lang;
  copy: SiteCopy['contactSection'];
  appItems: SiteCopy['appsSection']['items'];
  preselectedBakeryApp?: { id: AppId; nonce: number } | null;
  surface?: 'light' | 'muted';
}

interface FormErrors {
  fullName?: string;
  businessName?: string;
  phone?: string;
  apps?: string;
}

interface SubmittedOrder {
  productTag: string;
  fullName: string;
  businessName: string;
  phone: string;
  apps: string[];
  activity?: string;
  deviceCount: number;
  deviceCode?: string;
  message: string;
}

export function ProductOrderForm({
  id,
  category,
  lang,
  copy,
  appItems,
  preselectedBakeryApp,
  surface = 'light',
}: ProductOrderFormProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');

  // Bakery-only fields
  const [bakeryName, setBakeryName] = useState('');
  const [selectedBakeryApps, setSelectedBakeryApps] = useState<AppId[]>([
    'stock',
    'salaire',
    'ventes',
  ]);
  const [bakeryDeviceCount, setBakeryDeviceCount] = useState(1);
  const [bakeryCode, setBakeryCode] = useState('');

  // Boutique-only fields
  const [boutiqueMode, setBoutiqueMode] = useState<'windows' | 'cloud'>('windows');
  const [boutiqueName, setBoutiqueName] = useState('');
  const [boutiqueActivity, setBoutiqueActivity] = useState('');
  const [boutiquePcCount, setBoutiquePcCount] = useState(1);
  const [boutiqueDeviceCode, setBoutiqueDeviceCode] = useState('');

  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedOrder | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (category !== 'bakery' || !preselectedBakeryApp) return;
    setSubmitted(null);
    setErrors({});
    setSelectedBakeryApps([preselectedBakeryApp.id]);
  }, [category, preselectedBakeryApp]);

  const toggleBakeryApp = (appId: AppId) => {
    setSelectedBakeryApps((prev) =>
      prev.includes(appId)
        ? prev.filter((item) => item !== appId)
        : [...prev, appId]
    );
    setErrors((prev) => ({ ...prev, apps: undefined }));
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!fullName.trim()) next.fullName = copy.errName;

    const cleanPhone = phone.replace(/[\s.-]/g, '');
    if (!/^\+?\d{9,15}$/.test(cleanPhone)) next.phone = copy.errPhone;

    if (category === 'bakery') {
      if (!bakeryName.trim()) next.businessName = copy.bakery.errBusiness;
      if (selectedBakeryApps.length === 0) next.apps = copy.errApps;
    } else {
      if (!boutiqueName.trim()) next.businessName = copy.boutique.errBusiness;
    }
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

    if (category === 'bakery') {
      const chosenNames = appItems
        .filter((a) => selectedBakeryApps.includes(a.id))
        .map((a) => a.name);
      setSubmitted({
        productTag: copy.bakery.tag,
        fullName: fullName.trim(),
        businessName: bakeryName.trim(),
        phone: phone.trim(),
        apps: chosenNames,
        deviceCount: Math.max(1, bakeryDeviceCount),
        deviceCode: bakeryCode.trim() || undefined,
        message: message.trim(),
      });
    } else {
      setSubmitted({
        productTag:
          boutiqueMode === 'cloud' ? copy.boutique.cloudTag : copy.boutique.tag,
        fullName: fullName.trim(),
        businessName: boutiqueName.trim(),
        phone: phone.trim(),
        apps: [
          boutiqueMode === 'cloud'
            ? 'Gestion Boutique — Web Cloud'
            : 'Gestion Boutique — Windows',
        ],
        activity: boutiqueActivity.trim() || undefined,
        deviceCount: boutiqueMode === 'cloud' ? 1 : Math.max(1, boutiquePcCount),
        deviceCode:
          boutiqueMode === 'windows'
            ? boutiqueDeviceCode.trim() || undefined
            : undefined,
        message: message.trim(),
      });
    }
  };

  const formattedOrderMessage = submitted
    ? category === 'bakery'
      ? lang === 'ar'
        ? [
            submitted.productTag,
            'السلام عليكم Intrimind،',
            `التطبيقات المطلوبة: ${submitted.apps.join('، ')}`,
            `الاسم: ${submitted.fullName}`,
            `المخبزة: ${submitted.businessName}`,
            `الهاتف: ${submitted.phone}`,
            `عدد الهواتف (Android): ${submitted.deviceCount}`,
            submitted.deviceCode ? `الرمز في التطبيق: ${submitted.deviceCode}` : '',
            submitted.message ? `ملاحظة: ${submitted.message}` : '',
          ]
            .filter(Boolean)
            .join('\n')
        : [
            submitted.productTag,
            'Bonjour Intrimind,',
            `Applications : ${submitted.apps.join(', ')}`,
            `Nom : ${submitted.fullName}`,
            `Boulangerie : ${submitted.businessName}`,
            `Téléphone : ${submitted.phone}`,
            `Téléphones Android : ${submitted.deviceCount}`,
            submitted.deviceCode ? `Code / ID app : ${submitted.deviceCode}` : '',
            submitted.message ? `Message : ${submitted.message}` : '',
          ]
            .filter(Boolean)
            .join('\n')
      : lang === 'ar'
        ? [
            submitted.productTag,
            'السلام عليكم Intrimind،',
            `الصيغة: ${
              submitted.productTag === copy.boutique.cloudTag
                ? 'Gestion Boutique — Web Cloud'
                : 'Gestion Boutique — Windows'
            }`,
            `الاسم: ${submitted.fullName}`,
            `المحل / البوتيك: ${submitted.businessName}`,
            submitted.activity ? `نوع النشاط: ${submitted.activity}` : '',
            `الهاتف: ${submitted.phone}`,
            submitted.productTag !== copy.boutique.cloudTag
              ? `عدد حواسيب Windows: ${submitted.deviceCount}`
              : '',
            submitted.deviceCode
              ? `رمز الجهاز (Code Appareil): ${submitted.deviceCode}`
              : '',
            submitted.message ? `ملاحظة: ${submitted.message}` : '',
          ]
            .filter(Boolean)
            .join('\n')
        : [
            submitted.productTag,
            'Bonjour Intrimind,',
            `Mode : ${
              submitted.productTag === copy.boutique.cloudTag
                ? 'Gestion Boutique — Web Cloud'
                : 'Gestion Boutique — Windows'
            }`,
            `Nom : ${submitted.fullName}`,
            `Boutique : ${submitted.businessName}`,
            submitted.activity ? `Activité : ${submitted.activity}` : '',
            `Téléphone : ${submitted.phone}`,
            submitted.productTag !== copy.boutique.cloudTag
              ? `PC Windows : ${submitted.deviceCount}`
              : '',
            submitted.deviceCode ? `Code Appareil : ${submitted.deviceCode}` : '',
            submitted.message ? `Message : ${submitted.message}` : '',
          ]
            .filter(Boolean)
            .join('\n')
    : '';

  const emailSubject = submitted
    ? category === 'bakery'
      ? copy.bakery.emailSubject(submitted.businessName, submitted.apps.join(', '))
      : submitted.productTag === copy.boutique.cloudTag
      ? copy.boutique.cloudEmailSubject(submitted.businessName)
      : copy.boutique.emailSubject(submitted.businessName)
    : '';

  const whatsappHref = `${LINKS.whatsappUrl}?text=${encodeURIComponent(formattedOrderMessage)}`;
  const emailHref = submitted
    ? `mailto:${LINKS.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(formattedOrderMessage)}`
    : `mailto:${LINKS.email}`;

  const handleCopyMessage = async () => {
    if (!formattedOrderMessage) return;
    try {
      await navigator.clipboard.writeText(formattedOrderMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = formattedOrderMessage;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2400);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const sectionCopy = category === 'bakery' ? copy.bakery : copy.boutique;

  return (
    <div
      id={id}
      className={`scroll-mt-20 rounded-xl border border-[#E4E2DC] p-6 md:p-8 ${
        surface === 'muted' ? 'bg-white' : 'bg-[#FAFAF8]'
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium text-[#1F3A32] mb-2">
            {category === 'bakery' ? copy.tabs.bakerySub : copy.tabs.boutiqueSub}
          </p>
          <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#18181B] text-balance">
            {sectionCopy.formTitle}
          </h3>
          <p className="text-sm text-[#52525B] leading-relaxed mt-3">
            {sectionCopy.formSubtitle}
          </p>
          <p className="text-xs font-mono text-[#71717A] mt-4 pt-4 border-t border-[#E4E2DC]">
            {category === 'boutique' && boutiqueMode === 'cloud'
              ? copy.boutique.cloudTag
              : sectionCopy.tag}
          </p>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div className="space-y-5">
              <div className="w-11 h-11 rounded-full bg-[#E9EEEB] text-[#1F3A32] inline-flex items-center justify-center">
                <Check className="w-5 h-5" strokeWidth={2} />
              </div>
              <div className="space-y-1.5">
                <h4 className="font-display text-xl font-semibold text-[#18181B]">
                  {copy.sentTitle}
                </h4>
                <p className="text-sm text-[#52525B] leading-relaxed">
                  {copy.sentText(submitted.fullName, submitted.productTag)}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-[#F2F1ED]/70 border border-[#E4E2DC]">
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
                  href={LINKS.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#18181B] bg-white border border-[#E4E2DC] hover:bg-[#F2F1ED] rounded-lg transition-colors min-h-[44px]"
                >
                  <Send className="w-4 h-4" strokeWidth={1.75} />
                  {copy.sentTelegramBtn}
                </a>
                <a
                  href={emailHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#18181B] bg-white border border-[#E4E2DC] hover:bg-[#F2F1ED] rounded-lg transition-colors min-h-[44px]"
                >
                  <Mail className="w-4 h-4" strokeWidth={1.75} />
                  {copy.sentEmailBtn}
                </a>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#18181B] bg-white border border-[#E4E2DC] hover:bg-[#F2F1ED] rounded-lg transition-colors min-h-[44px]"
                >
                  {copied ? (
                    <Check
                      className="w-4 h-4 text-[#1F3A32]"
                      strokeWidth={2}
                    />
                  ) : (
                    <Copy className="w-4 h-4" strokeWidth={1.75} />
                  )}
                  <span>{copied ? copy.copiedBtn : copy.copyMessageBtn}</span>
                </button>
              </div>
              <p className="text-xs text-[#71717A] leading-relaxed">
                {copy.telegramHint}
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(null)}
                className="text-xs font-medium text-[#52525B] hover:text-[#18181B] underline underline-offset-4"
              >
                {copy.newMsgBtn}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor={`${id}-name`}
                    className="block text-sm font-medium text-[#18181B] mb-1.5"
                  >
                    {copy.fullName}
                  </label>
                  <input
                    id={`${id}-name`}
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    placeholder={copy.fullNamePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E2DC] rounded-lg text-[#18181B] placeholder:text-[#71717A]/70 focus:border-[#1F3A32] transition-colors"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-[#991B1B] mt-1">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor={`${id}-phone`}
                    className="block text-sm font-medium text-[#18181B] mb-1.5"
                  >
                    {copy.phone}
                  </label>
                  <input
                    id={`${id}-phone`}
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder={copy.phonePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-white border border-[#E4E2DC] rounded-lg text-[#18181B] placeholder:text-[#71717A]/70 focus:border-[#1F3A32] transition-colors text-start"
                  />
                  {errors.phone && (
                    <p className="text-xs text-[#991B1B] mt-1">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              {category === 'bakery' ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor={`${id}-bakery`}
                        className="block text-sm font-medium text-[#18181B] mb-1.5"
                      >
                        {copy.bakery.businessLabel}
                      </label>
                      <input
                        id={`${id}-bakery`}
                        type="text"
                        value={bakeryName}
                        onChange={(e) => {
                          setBakeryName(e.target.value);
                          setErrors((prev) => ({
                            ...prev,
                            businessName: undefined,
                          }));
                        }}
                        placeholder={copy.bakery.businessPlaceholder}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E2DC] rounded-lg text-[#18181B] placeholder:text-[#71717A]/70 focus:border-[#1F3A32] transition-colors"
                      />
                      {errors.businessName && (
                        <p className="text-xs text-[#991B1B] mt-1">
                          {errors.businessName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor={`${id}-devices`}
                        className="block text-sm font-medium text-[#18181B] mb-1.5"
                      >
                        {copy.bakery.devicesLabel}
                      </label>
                      <input
                        id={`${id}-devices`}
                        type="number"
                        min={1}
                        max={20}
                        value={bakeryDeviceCount}
                        onChange={(e) =>
                          setBakeryDeviceCount(
                            Math.max(1, parseInt(e.target.value, 10) || 1)
                          )
                        }
                        className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-white border border-[#E4E2DC] rounded-lg text-[#18181B] focus:border-[#1F3A32] transition-colors"
                      />
                    </div>
                  </div>

                  <fieldset className="space-y-2">
                    <legend className="text-sm font-medium text-[#18181B]">
                      {copy.bakery.appsLabel}
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {appItems.map((app) => {
                        const checked = selectedBakeryApps.includes(app.id);
                        return (
                          <label
                            key={app.id}
                            className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border text-sm cursor-pointer transition-colors ${
                              checked
                                ? 'bg-[#E9EEEB] border-[#1F3A32]/35 text-[#18181B]'
                                : 'bg-white border-[#E4E2DC] text-[#52525B] hover:bg-[#F2F1ED]'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleBakeryApp(app.id)}
                              className="w-4 h-4 accent-[#1F3A32]"
                            />
                            <span className="truncate">{app.name}</span>
                          </label>
                        );
                      })}
                    </div>
                    {errors.apps && (
                      <p className="text-xs text-[#991B1B] mt-1">
                        {errors.apps}
                      </p>
                    )}
                  </fieldset>

                  <div>
                    <label
                      htmlFor={`${id}-code`}
                      className="block text-sm font-medium text-[#18181B] mb-1.5"
                    >
                      {copy.bakery.codeLabel}
                    </label>
                    <input
                      id={`${id}-code`}
                      type="text"
                      dir="ltr"
                      value={bakeryCode}
                      onChange={(e) => setBakeryCode(e.target.value)}
                      placeholder={copy.bakery.codePlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-[#E4E2DC] rounded-lg text-[#18181B] placeholder:text-[#71717A]/70 focus:border-[#1F3A32] transition-colors text-start"
                    />
                  </div>
                </>
              ) : (
                <>
                  <fieldset className="space-y-2">
                    <legend className="text-sm font-medium text-[#18181B]">
                      {copy.boutique.modeLabel}
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setBoutiqueMode('windows')}
                        className={`px-3.5 py-2.5 rounded-lg border text-sm text-start transition-colors min-h-[44px] ${
                          boutiqueMode === 'windows'
                            ? 'bg-[#E9EEEB] border-[#1F3A32]/40 text-[#18181B] font-medium'
                            : 'bg-white border-[#E4E2DC] text-[#52525B] hover:bg-[#F2F1ED]'
                        }`}
                      >
                        {copy.boutique.modeWindows}
                      </button>
                      <button
                        type="button"
                        onClick={() => setBoutiqueMode('cloud')}
                        className={`px-3.5 py-2.5 rounded-lg border text-sm text-start transition-colors min-h-[44px] ${
                          boutiqueMode === 'cloud'
                            ? 'bg-[#E9EEEB] border-[#1F3A32]/40 text-[#18181B] font-medium'
                            : 'bg-white border-[#E4E2DC] text-[#52525B] hover:bg-[#F2F1ED]'
                        }`}
                      >
                        {copy.boutique.modeCloud}
                      </button>
                    </div>
                  </fieldset>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor={`${id}-boutique`}
                        className="block text-sm font-medium text-[#18181B] mb-1.5"
                      >
                        {copy.boutique.businessLabel}
                      </label>
                      <input
                        id={`${id}-boutique`}
                        type="text"
                        value={boutiqueName}
                        onChange={(e) => {
                          setBoutiqueName(e.target.value);
                          setErrors((prev) => ({
                            ...prev,
                            businessName: undefined,
                          }));
                        }}
                        placeholder={copy.boutique.businessPlaceholder}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E2DC] rounded-lg text-[#18181B] placeholder:text-[#71717A]/70 focus:border-[#1F3A32] transition-colors"
                      />
                      {errors.businessName && (
                        <p className="text-xs text-[#991B1B] mt-1">
                          {errors.businessName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor={`${id}-activity`}
                        className="block text-sm font-medium text-[#18181B] mb-1.5"
                      >
                        {copy.boutique.activityLabel}
                      </label>
                      <input
                        id={`${id}-activity`}
                        type="text"
                        value={boutiqueActivity}
                        onChange={(e) => setBoutiqueActivity(e.target.value)}
                        placeholder={copy.boutique.activityPlaceholder}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E2DC] rounded-lg text-[#18181B] placeholder:text-[#71717A]/70 focus:border-[#1F3A32] transition-colors"
                      />
                    </div>
                  </div>

                  {boutiqueMode === 'windows' && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor={`${id}-code`}
                          className="block text-sm font-medium text-[#18181B] mb-1.5"
                        >
                          {copy.boutique.codeLabel}
                        </label>
                        <input
                          id={`${id}-code`}
                          type="text"
                          dir="ltr"
                          value={boutiqueDeviceCode}
                          onChange={(e) =>
                            setBoutiqueDeviceCode(e.target.value)
                          }
                          placeholder={copy.boutique.codePlaceholder}
                          className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-[#E4E2DC] rounded-lg text-[#18181B] placeholder:text-[#71717A]/70 focus:border-[#1F3A32] transition-colors text-start"
                        />
                        <p className="text-xs text-[#71717A] mt-1">
                          {copy.boutique.codeHint}
                        </p>
                      </div>

                      <div>
                        <label
                          htmlFor={`${id}-pcs`}
                          className="block text-sm font-medium text-[#18181B] mb-1.5"
                        >
                          {copy.boutique.pcsLabel}
                        </label>
                        <input
                          id={`${id}-pcs`}
                          type="number"
                          min={1}
                          max={20}
                          value={boutiquePcCount}
                          onChange={(e) =>
                            setBoutiquePcCount(
                              Math.max(1, parseInt(e.target.value, 10) || 1)
                            )
                          }
                          className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-white border border-[#E4E2DC] rounded-lg text-[#18181B] focus:border-[#1F3A32] transition-colors"
                        />
                      </div>
                    </div>
                  )}
                </>
              )}

              <div>
                <label
                  htmlFor={`${id}-msg`}
                  className="block text-sm font-medium text-[#18181B] mb-1.5"
                >
                  {copy.messageLabel}
                </label>
                <textarea
                  id={`${id}-msg`}
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={sectionCopy.messagePlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E2DC] rounded-lg text-[#18181B] placeholder:text-[#71717A]/70 focus:border-[#1F3A32] transition-colors resize-none"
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
    </div>
  );
}
