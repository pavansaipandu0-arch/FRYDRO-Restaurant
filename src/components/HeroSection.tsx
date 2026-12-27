import { ArrowDown, MessageCircle } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function HeroSection() {
  const quickWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${RESTAURANT_INFO.name}! I would like to place an order or check today's menu.`
  );

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center pt-20 overflow-hidden bg-[#110f0d]"
    >
      {/* Background Hero Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-feast.jpg"
          alt="FRYDRO Restaurant signature feast spread with spiced starters, biryani, and grilled burger"
          className="h-full w-full object-cover object-center scale-[1.02]"
        />
        {/* Clean dark editorial overlay for crisp typography readability */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#110f0d]/95 via-[#110f0d]/78 to-[#110f0d]/30"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#141210] via-transparent to-[#110f0d]/50"
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="max-w-2xl">
          {/* Small Restaurant Branding Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e05a2b]/40 bg-[#1a1613]/80 backdrop-blur-sm px-4 py-1.5 mb-7">
            <span className="h-2 w-2 rounded-full bg-[#e05a2b]" aria-hidden="true" />
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#e8dccb]">
              {RESTAURANT_INFO.tagline}
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#fbf8f3] leading-[1.08]">
            GOOD FOOD.
            <br />
            GREAT MOOD.
            <br />
            <span className="text-[#e05a2b]">ONLY AT FRYDRO.</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#e0d4be] leading-relaxed max-w-xl">
            Discover delicious flavours, freshly prepared meals, and a dining
            experience worth coming back for.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-3.5 sm:gap-4">
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#d94f23] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#fbf8f3] shadow-lg hover:bg-[#c24119] transition-all duration-200 hover:-translate-y-0.5"
            >
              Explore Our Menu
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#e8dccb]/35 bg-[#1b1714]/75 backdrop-blur-sm px-7 py-3.5 text-sm sm:text-base font-semibold text-[#fbf8f3] hover:border-[#25D366] hover:text-[#25D366] transition-all duration-200 hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Order on WhatsApp
            </a>
          </div>

          {/* Subtle Location Cue */}
          <p className="mt-10 text-xs sm:text-sm text-[#cfc0aa] tracking-wide">
            Opposite Sonovision, J.P. Road &bull; Bhimavaram, Andhra Pradesh
          </p>
        </div>
      </div>
    </section>
  );
}
