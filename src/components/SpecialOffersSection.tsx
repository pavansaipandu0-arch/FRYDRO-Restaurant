import { Check, MessageCircle, Tag } from 'lucide-react';
import { SPECIAL_OFFERS } from '../data/restaurantData';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function SpecialOffersSection() {
  return (
    <section
      id="offers"
      className="bg-[#141210] py-20 sm:py-24 lg:py-28 border-t border-[#2a241e]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e05a2b] mb-3">
            Promotions &amp; Combos
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#fbf8f3]">
            Special Offers
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#cfc0aa] leading-relaxed">
            Explore our sample combo and sharing offers below. All promotions
            listed here are editable samples until FRYDRO&apos;s current offers
            are confirmed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {SPECIAL_OFFERS.map((offer) => (
            <article
              key={offer.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#2f2922] bg-[#1c1814] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#e05a2b]/55"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#241f1b]">
                <img
                  src={offer.image}
                  alt={offer.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#1c1814] via-transparent to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#d94f23] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white shadow">
                  <Tag className="h-3 w-3" aria-hidden="true" />
                  {offer.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl font-bold text-[#fbf8f3]">
                    {offer.title}
                  </h3>
                </div>
                <p className="mt-1 text-sm font-semibold text-[#e05a2b]">
                  {offer.samplePrice}
                </p>

                <p className="mt-3 text-sm text-[#cfc0aa] leading-relaxed">
                  {offer.description}
                </p>

                <ul className="mt-5 space-y-2 text-sm text-[#e8dccb] flex-1">
                  {offer.highlights.map((line) => (
                    <li key={line} className="flex items-center gap-2">
                      <Check
                        className="h-4 w-4 text-[#e05a2b] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-[#2d2721]">
                  <a
                    href={buildWhatsAppUrl(offer.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#d94f23] px-5 py-3 text-sm font-semibold text-[#fbf8f3] hover:bg-[#c24119] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Order Now on WhatsApp
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
