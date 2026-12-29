import React from 'react';
import {
  Compass,
  Building2,
  Hotel,
  Utensils,
  Plane,
  UtensilsCrossed,
  Languages,
  MessageCircle,
  Calendar,
  ArrowRight,
  Briefcase,
  Mail
} from 'lucide-react';
import { getWhatsAppUrl } from '../utils/whatsapp';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

interface ServicesProps {
  onSelectContactTopic?: (topicKey: string) => void;
}

const serviceIconById: Record<string, React.ElementType> = {
  'local-recommendations': Compass,
  'personalized-itinerary-guidance': Calendar,
  'hotel-reservation-assistance': Hotel,
  'restaurant-reservations': Utensils,
  'business-dinners-meetings': Briefcase,
  'transportation-guidance': Plane,
  'arabic-spanish-assistance': Languages,
  'halal-friendly-recommendations': UtensilsCrossed,
  'whatsapp-travel-support': MessageCircle,
  fallback: Building2,
};

const NEW_SERVICE_IDS = new Set([
  'hotel-reservation-assistance',
  'restaurant-reservations',
  'business-dinners-meetings',
]);

export const Services: React.FC<ServicesProps> = ({ onSelectContactTopic }) => {
  const { language, isRtl } = useLanguage();
  const t = translations[language] || translations.en;

  const handleContactFormClick = (topicKey: string) => {
    if (onSelectContactTopic) {
      onSelectContactTopic(topicKey);
    }
    const target = document.getElementById('contact-form') || document.getElementById('contact');
    if (target) {
      const headerOffset = 80;
      const offsetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="how-we-help" className="py-20 sm:py-28 bg-white border-t border-stone-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-900 border border-amber-400/40 text-xs font-semibold uppercase tracking-wider mb-4">
            <Briefcase className="w-3.5 h-3.5 text-amber-600" />
            <span className="text-emerald-900 font-bold">{t.services.badge}</span>
          </div>

          <h2
            id="services-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-serif-title font-bold tracking-tight mb-5"
          >
            <span className="text-emerald-950">{t.services.titleStart}</span>
            <span className="text-amber-600">{t.services.titleEnd}</span>
          </h2>

          <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-2xl mx-auto font-normal">
            {t.services.desc}
          </p>
        </div>

        {/* 9 Services Cards Grid (3x3 on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {t.services.items.map((service) => {
            const IconComponent = serviceIconById[service.id] || Compass;
            const isFeatured = NEW_SERVICE_IDS.has(service.id);

            return (
              <article
                key={service.id}
                id={`service-card-${service.id}`}
                className={`group relative rounded-2xl p-7 sm:p-8 border transition-all duration-300 hover:shadow-lg flex flex-col justify-between ${
                  isFeatured
                    ? 'bg-gradient-to-b from-emerald-50/60 to-white border-amber-400/50 hover:border-amber-500 shadow-xs'
                    : 'bg-stone-50/70 hover:bg-white border-stone-200/80 hover:border-amber-400/50'
                }`}
              >
                <div>
                  {/* Top Icon & Badge */}
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 shrink-0 ${
                        isFeatured
                          ? 'bg-emerald-900 text-amber-300 ring-2 ring-amber-400/60 group-hover:bg-emerald-950'
                          : 'bg-emerald-950 text-amber-300 ring-1 ring-amber-400/40 group-hover:bg-emerald-900 group-hover:text-amber-200'
                      }`}
                    >
                      <IconComponent className="w-6 h-6 stroke-[1.8]" />
                    </div>
                    {service.badge && (
                      <span
                        className={`text-[11px] font-bold px-3 py-1 rounded-full border transition-colors ${
                          isFeatured
                            ? 'text-amber-900 bg-amber-100 border-amber-400/70'
                            : 'text-emerald-900 bg-amber-100/90 border-amber-300/60'
                        }`}
                      >
                        {service.badge}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-emerald-950 mb-3 tracking-tight group-hover:text-amber-600 transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                    {service.description}
                  </p>
                </div>

                {/* Direct Action Links: WhatsApp & Contact Form */}
                <div className="pt-4 border-t border-stone-200/70 mt-auto flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={getWhatsAppUrl(service.whatsAppMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    id={`service-wa-${service.id}`}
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
                    onClick={() => handleContactFormClick(service.topicKey)}
                    id={`service-contact-${service.id}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-stone-600 hover:text-emerald-900 underline decoration-stone-300 hover:decoration-emerald-700 underline-offset-4 transition-colors cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.services.contactUs}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Services Action Strip */}
        <div className="mt-14 rounded-3xl bg-stone-50 border border-stone-200/90 p-7 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xs">
          <div className={`max-w-2xl text-center ${isRtl ? 'lg:text-right' : 'lg:text-left'}`}>
            <h3 className="text-xl sm:text-2xl font-serif-title font-bold text-emerald-950 mb-2">
              {t.services.bottomCtaTitle}
            </h3>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              {t.services.bottomCtaDesc}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto shrink-0">
            <a
              href={getWhatsAppUrl(
                language === 'ar'
                  ? 'مرحباً، أود طلب مساعدة مخصصة في السفر أو حجز الفنادق أو المطاعم أو اجتماع عمل في المكسيك.'
                  : language === 'es'
                  ? 'Hola, me gustaría solicitar asistencia personalizada para mi viaje, reserva de hotel, restaurante o reunión de negocios en México.'
                  : 'Hello, I would like to request tailored travel, hotel, restaurant, or business meeting assistance in Mexico.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              id="services-request-assistance-btn"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-emerald-700 hover:bg-emerald-800 active:bg-emerald-900 text-white font-semibold text-sm shadow-md transition-all duration-200"
            >
              <MessageCircle className="w-4 h-4 text-emerald-200" />
              <span>{t.services.requestAssistance}</span>
            </a>

            <button
              type="button"
              onClick={() => handleContactFormClick('general')}
              id="services-contact-us-btn"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-amber-50 text-emerald-950 border border-amber-400/70 font-semibold text-sm shadow-xs transition-all duration-200 cursor-pointer"
            >
              <Mail className="w-4 h-4 text-amber-600" />
              <span>{t.services.contactUs}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
