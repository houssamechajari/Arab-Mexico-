import React, { useState, useEffect } from 'react';
import {
  MessageCircle,
  Phone,
  User,
  Copy,
  Check,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Send,
  AlertCircle
} from 'lucide-react';
import {
  getWhatsAppUrl,
  WHATSAPP_PHONE_FORMATTED,
  FOUNDER_NAME
} from '../utils/whatsapp';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

interface ContactCtaProps {
  selectedTopic?: string;
  onTopicChange?: (topicKey: string) => void;
}

export const ContactCta: React.FC<ContactCtaProps> = ({ selectedTopic, onTopicChange }) => {
  const [copied, setCopied] = useState(false);
  const [messageCopied, setMessageCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(selectedTopic || 'hotel');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const { language, isRtl } = useLanguage();
  const t = translations[language] || translations.en;

  useEffect(() => {
    if (selectedTopic) {
      setTopic(selectedTopic);
      setPreparedUrl(null);
      setFormError('');
    }
  }, [selectedTopic]);

  const selectedTopicLabel =
    t.contact.topics.find((item) => item.key === topic)?.label || t.contact.topics[0]?.label || topic;

  const buildInquiryText = () => {
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMsg = message.trim();

    if (language === 'ar') {
      return [
        'مرحباً دليل المكسيك للعرب،',
        `الاسم: ${cleanName}`,
        cleanEmail ? `البريد الإلكتروني: ${cleanEmail}` : '',
        `الخدمة / الاستفسار: ${selectedTopicLabel}`,
        `التفاصيل: ${cleanMsg}`,
      ]
        .filter(Boolean)
        .join('\n');
    }

    if (language === 'es') {
      return [
        'Hola Arab Mexico Guide,',
        `Nombre: ${cleanName}`,
        cleanEmail ? `Correo: ${cleanEmail}` : '',
        `Servicio / Consulta: ${selectedTopicLabel}`,
        `Detalles: ${cleanMsg}`,
      ]
        .filter(Boolean)
        .join('\n');
    }

    return [
      'Hello Arab Mexico Guide,',
      `Name: ${cleanName}`,
      cleanEmail ? `Email: ${cleanEmail}` : '',
      `Service / Inquiry: ${selectedTopicLabel}`,
      `Details: ${cleanMsg}`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const copyPhoneNumber = () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        navigator.clipboard.writeText(WHATSAPP_PHONE_FORMATTED);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch {
      // Ignore clipboard write restrictions in iframe
    }
  };

  const handleCopyInquiry = () => {
    if (!name.trim() || !message.trim()) {
      setFormError(t.contact.validationError);
      return;
    }
    setFormError('');
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        navigator.clipboard.writeText(buildInquiryText());
        setMessageCopied(true);
        setTimeout(() => setMessageCopied(false), 2500);
      }
    } catch {
      // Ignore clipboard write restrictions in iframe
    }
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setFormError(t.contact.validationError);
      return;
    }
    setFormError('');
    const waUrl = getWhatsAppUrl(buildInquiryText());
    setPreparedUrl(waUrl);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-stone-50 border-t border-stone-200/70">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-br from-emerald-950 via-stone-900 to-stone-950 text-white p-7 sm:p-12 md:p-16 shadow-2xl overflow-hidden border border-amber-400/25">
          {/* Subtle lighting decorations */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 text-center max-w-2xl mx-auto flex flex-col items-center">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/90 border border-amber-400/40 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-6">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{t.contact.badge}</span>
            </div>

            {/* Title */}
            <h2
              id="contact-cta-title"
              className="text-3xl sm:text-4xl md:text-5xl font-serif-title font-bold tracking-tight mb-4"
            >
              <span className="text-white">{t.contact.titleStart}</span>
              <span className="text-amber-300">{t.contact.titleEnd}</span>
            </h2>

            {/* Text */}
            <p className="text-base sm:text-lg text-emerald-200 leading-relaxed mb-8 max-w-lg font-medium">
              {t.contact.desc}
            </p>

            {/* Starter chips */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
              {t.contact.prompts.map((prompt, i) => (
                <a
                  key={i}
                  href={getWhatsAppUrl(`${language === 'ar' ? 'مرحباً، أود الاستفسار عن' : language === 'es' ? 'Hola, me gustaría consultar sobre' : 'Hello, I would like to ask about'}: ${prompt}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/10 hover:bg-white/20 border border-white/15 text-stone-200 hover:text-white transition-all"
                >
                  &ldquo;{prompt}&rdquo;
                </a>
              ))}
            </div>

            {/* Big WhatsApp Chat Button */}
            <a
              href={getWhatsAppUrl(
                language === 'ar'
                  ? 'مرحباً، أود الاستشارة حول خدمات المساعدة السياحية أو الحجوزات أو شراكات الأعمال في المكسيك.'
                  : language === 'es'
                  ? 'Hola, me gustaría consultar sobre asistencia de viaje, reservas o alianzas comerciales en México.'
                  : 'Hello, I would like to consult about your travel assistance, reservations, or business partnerships in Mexico.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              id="main-contact-whatsapp-btn"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-4.5 rounded-full bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-lg shadow-xl shadow-emerald-950/50 hover:shadow-emerald-900/60 hover:-translate-y-0.5 transition-all duration-200 mb-10 group"
            >
              <MessageCircle className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
              <span>{t.contact.chatNow}</span>
              <ArrowRight className={`w-5 h-5 text-emerald-200 transform ${isRtl ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'} transition-transform`} />
            </a>

            {/* Contact Details Card */}
            <div className="w-full max-w-md bg-white/10 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div className={isRtl ? 'text-right' : 'text-left'}>
                  <div className="text-xs text-stone-300">{t.founder.role}</div>
                  <div className="text-sm sm:text-base font-bold text-white">{FOUNDER_NAME}</div>
                </div>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm sm:text-base font-mono font-semibold text-emerald-300 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span className="dir-ltr">{WHATSAPP_PHONE_FORMATTED}</span>
                </a>

                <button
                  type="button"
                  onClick={copyPhoneNumber}
                  title={t.contact.copyNumber}
                  id="copy-phone-number-btn"
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-stone-300 hover:text-white transition-colors cursor-pointer"
                  aria-label={t.contact.copyNumber}
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {copied && (
              <span className="text-xs text-emerald-400 mt-2 animate-fade-in font-medium">
                {t.contact.copied}
              </span>
            )}
          </div>

          {/* Structured Contact & Reservation Inquiry Form */}
          <div
            id="contact-form"
            className="relative z-10 mt-12 pt-10 border-t border-white/15 max-w-2xl mx-auto scroll-mt-24"
          >
            <div className="text-center mb-7">
              <h3 className="text-2xl sm:text-3xl font-serif-title font-bold text-white mb-2">
                {t.contact.formTitle}
              </h3>
              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                {t.contact.formSubtitle}
              </p>
            </div>

            <form
              onSubmit={handleFormSubmit}
              className="bg-white/5 backdrop-blur-md border border-white/15 rounded-2xl p-6 sm:p-8 space-y-5"
              noValidate
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className={isRtl ? 'text-right' : 'text-left'}>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-amber-300 mb-1.5">
                    {t.contact.nameLabel} *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (preparedUrl) setPreparedUrl(null);
                    }}
                    placeholder={t.contact.namePlaceholder}
                    className="w-full rounded-xl bg-stone-950/70 border border-white/20 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/30 px-4 py-3 text-sm text-white placeholder:text-stone-400 transition-colors"
                  />
                </div>

                <div className={isRtl ? 'text-right' : 'text-left'}>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-amber-300 mb-1.5">
                    {t.contact.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (preparedUrl) setPreparedUrl(null);
                    }}
                    placeholder={t.contact.emailPlaceholder}
                    className="w-full rounded-xl bg-stone-950/70 border border-white/20 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/30 px-4 py-3 text-sm text-white placeholder:text-stone-400 transition-colors"
                  />
                </div>
              </div>

              <div className={isRtl ? 'text-right' : 'text-left'}>
                <label htmlFor="contact-topic" className="block text-xs font-semibold text-amber-300 mb-1.5">
                  {t.contact.topicLabel}
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => {
                    const nextTopic = e.target.value;
                    setTopic(nextTopic);
                    if (onTopicChange) onTopicChange(nextTopic);
                    if (preparedUrl) setPreparedUrl(null);
                  }}
                  className="w-full rounded-xl bg-stone-950/90 border border-white/20 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/30 px-4 py-3 text-sm text-white transition-colors cursor-pointer"
                >
                  {t.contact.topics.map((item) => (
                    <option key={item.key} value={item.key} className="bg-stone-900 text-white">
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className={isRtl ? 'text-right' : 'text-left'}>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-amber-300 mb-1.5">
                  {t.contact.messageLabel} *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (preparedUrl) setPreparedUrl(null);
                  }}
                  placeholder={t.contact.messagePlaceholder}
                  className="w-full rounded-xl bg-stone-950/70 border border-white/20 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/30 px-4 py-3 text-sm text-white placeholder:text-stone-400 transition-colors resize-y"
                />
              </div>

              {formError && (
                <div
                  role="alert"
                  className="flex items-center gap-2 text-xs sm:text-sm text-amber-200 bg-amber-950/60 border border-amber-400/40 rounded-xl px-4 py-3"
                >
                  <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="submit"
                  id="contact-form-submit-btn"
                  className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-emerald-950/40 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4 shrink-0" />
                  <span>{t.contact.submitButton}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyInquiry}
                  id="contact-form-copy-btn"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-stone-200 hover:text-white border border-white/20 font-semibold text-sm transition-all cursor-pointer"
                >
                  {messageCopied ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4 text-amber-300" />
                  )}
                  <span>{messageCopied ? t.contact.messageCopied : t.contact.copyMessageButton}</span>
                </button>
              </div>

              {preparedUrl && (
                <div
                  id="contact-form-success"
                  className="rounded-xl bg-emerald-900/60 border border-emerald-400/40 p-4 text-center space-y-3 animate-fade-in"
                >
                  <div>
                    <p className="text-sm font-bold text-emerald-200">{t.contact.successTitle}</p>
                    <p className="text-xs text-stone-200 mt-1">{t.contact.successDesc}</p>
                  </div>
                  <a
                    href={preparedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="contact-form-open-wa-link"
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-sm shadow-md transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.contact.openWhatsAppLink}</span>
                  </a>
                </div>
              )}
            </form>

            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-stone-300 text-center">
              <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{t.contact.disclaimer}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

