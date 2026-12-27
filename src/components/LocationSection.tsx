import { MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function LocationSection() {
  const contactWhatsApp = buildWhatsAppUrl(
    `Hello ${RESTAURANT_INFO.name}! I have a quick question about visiting or ordering.`
  );

  return (
    <section
      id="contact"
      className="bg-[#181512] py-20 sm:py-24 lg:py-28 border-t border-[#2a241e]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e05a2b] mb-3">
            Visit or Reach Us
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#fbf8f3]">
            Find FRYDRO
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#cfc0aa] leading-relaxed">
            Drop by our restaurant on J.P. Road in Bhimavaram, or reach out
            directly by phone or WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Details Card */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#2f2922] bg-[#1e1a16] p-7 sm:p-8 shadow-lg">
            <div className="space-y-7">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2c221b] text-[#e05a2b] shrink-0">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#b6a38c]">
                    Restaurant Address
                  </h3>
                  <p className="mt-1.5 font-display text-xl font-bold text-[#fbf8f3]">
                    {RESTAURANT_INFO.fullName}
                  </p>
                  <address className="mt-1 not-italic text-sm sm:text-base text-[#e0d4be] leading-relaxed">
                    {RESTAURANT_INFO.addressLine1}
                    <br />
                    {RESTAURANT_INFO.addressLine2}
                    <br />
                    {RESTAURANT_INFO.addressLine3}
                  </address>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2c221b] text-[#e05a2b] shrink-0">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#b6a38c]">
                    Phone &amp; WhatsApp
                  </h3>
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="mt-1.5 inline-block text-xl font-bold text-[#fbf8f3] hover:text-[#e05a2b] transition-colors"
                  >
                    {RESTAURANT_INFO.phoneDisplay}
                  </a>
                  <p className="mt-1 text-xs text-[#9f8d77]">
                    Call directly or send us a message on WhatsApp to enquire or
                    order.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-9 pt-7 border-t border-[#2f2922] flex flex-col gap-3">
              <a
                href={RESTAURANT_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#d94f23] px-5 py-3 text-sm font-semibold text-white hover:bg-[#c24119] transition-colors"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get Directions
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-lg border border-[#3a322a] bg-[#141210] px-4 py-3 text-sm font-semibold text-[#fbf8f3] hover:border-[#e05a2b] hover:text-[#e05a2b] transition-colors"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call Now
                </a>

                <a
                  href={contactWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-lg border border-[#25D366]/50 bg-[#14231a] px-4 py-3 text-sm font-semibold text-[#25D366] hover:bg-[#25D366] hover:text-[#0d1f14] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Google Maps Embed */}
          <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-[#2f2922] bg-[#141210] shadow-lg min-h-[340px] sm:min-h-[400px]">
            <iframe
              title="FRYDRO Restaurant location map — Opposite Sonovision, J.P. Road, Bhimavaram"
              src={RESTAURANT_INFO.mapsEmbedUrl}
              className="h-full w-full min-h-[340px] sm:min-h-[400px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
