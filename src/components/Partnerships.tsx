import React from 'react';
import {
  Handshake,
  Hotel,
  UtensilsCrossed,
  Globe,
  CheckCircle2,
  MessageCircle,
  Mail,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { getWhatsAppUrl } from '../utils/whatsapp';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

interface PartnershipsProps {
  onSelectContactTopic?: (topicKey: string) => void;
}

const partnerIconById: Record<string, React.ElementType> = {
  'hotels-resorts': Hotel,
  'restaurants-venues': UtensilsCrossed,
  'tourism-companies': Globe,
};

export const Partnerships: React.FC<PartnershipsProps> = ({ onSelectContactTopic }) => {
  const { language, isRtl } = useLanguage();
  const t = translations[language] || translations.en;

  const handleContactPartnerClick = () => {
    if (onSelectContactTopic) {
      onSelectContactTopic('partnership');
    }
    const target = document.getElementById('contact-form') || document.getElementById('contact');
    if (target) {
      const headerOffset = 80;
      const offsetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="partnerships"
      className="py-20 sm:py-28 bg-[#fbf9f5] border-t border-stone-200/80 relative overflow-hidden"
    >
      {/* Subtle ambient background accents matching site palette */}
      <div className="absolute top-12 right-12 w-72 h-72 bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 left-12 w-72 h-72 bg-emerald-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950 text-amber-300 border border-amber-400/40 text-xs sm:text-sm font-semibold uppercase tracking-wider mb-4 shadow-xs">
            <Handshake className="w-4 h-4 text-amber-400" />
            <span>{t.partnerships.badge}</span>
          </div>

          <h2
            id="partnerships-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-serif-title font-bold tracking-tight mb-5"
          >
            <span className="text-emerald-950">{t.partnerships.titleStart}</span>
            <span className="text-amber-600">{t.partnerships.titleEnd}</span>
          </h2>

          <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-2xl mx-auto font-normal">
            {t.partnerships.desc}
          </p>
        </div>

        {/* 3 Dedicated Partner Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-14">
          {t.partnerships.partnerCategories.map((category) => {
            const IconComponent = partnerIconById[category.id] || Handshake;

            return (
              <article
                key={category.id}
                id={`partner-card-${category.id}`}
                className="group bg-white rounded-3xl p-7 sm:p-8 border border-stone-200/90 hover:border-amber-400/70 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-emerald-950 text-amber-300 ring-1 ring-amber-400/50 group-hover:bg-emerald-900 flex items-center justify-center shrink-0 transition-colors">
                      <IconComponent className="w-6 h-6 stroke-[1.8]" />
                    </div>
                    <span className="text-[11px] font-bold text-emerald-900 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                      {category.badge}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-serif-title font-bold text-emerald-950 mb-3 group-hover:text-amber-600 transition-colors">
                    {category.title}
                  </h3>

                  <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-6">
                    {category.description}
                  </p>

                  <ul className="space-y-2.5 mb-7">
                    {category.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-stone-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-stone-100 mt-auto flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={getWhatsAppUrl(category.whatsAppMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    id={`partner-wa-${category.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-800 hover:text-amber-600 transition-colors group/link"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-600 group-hover/link:text-amber-600 shrink-0" />
                    <span>{t.services.requestAssistance}</span>
                    <ArrowRight
                      className={`w-3.5 h-3.5 transform ${
                        isRtl ? 'rotate-180 group-hover/link:-translate-x-1' : 'group-hover/link:translate-x-1'
                      } transition-transform text-amber-600`}
                    />
                  </a>

                  <button
                    type="button"
                    onClick={handleContactPartnerClick}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-stone-600 hover:text-emerald-900 underline decoration-stone-300 hover:decoration-emerald-700 underline-offset-4 transition-colors cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.partnerships.ctaContactUs}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Luxury Partnership Collaboration Banner */}
        <div className="relative rounded-3xl bg-gradient-to-br from-emerald-950 via-stone-900 to-stone-950 text-white p-8 sm:p-12 border border-amber-400/35 shadow-2xl overflow-hidden">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-4">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>{t.partnerships.bannerBadge}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif-title font-bold text-white mb-4">
                {t.partnerships.bannerTitle}
              </h3>

              <p className="text-stone-300 text-sm sm:text-base leading-relaxed mb-6 max-w-2xl">
                {t.partnerships.bannerDesc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-stone-200">
                {t.partnerships.bannerBenefits.map((benefit, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3 sm:gap-4">
              <a
                href={getWhatsAppUrl(t.partnerships.bannerWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                id="partnerships-whatsapp-cta"
                className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-emerald-950/50 transition-all duration-200"
              >
                <MessageCircle className="w-5 h-5 shrink-0" />
                <span>{t.partnerships.ctaRequestAssistance}</span>
              </a>

              <button
                type="button"
                onClick={handleContactPartnerClick}
                id="partnerships-contact-us-cta"
                className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-white/10 hover:bg-white/20 text-amber-300 border border-amber-400/40 font-bold text-sm sm:text-base transition-all duration-200 cursor-pointer"
              >
                <Mail className="w-5 h-5 shrink-0" />
                <span>{t.partnerships.ctaContactUs}</span>
                <ArrowRight className={`w-4 h-4 transform ${isRtl ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
