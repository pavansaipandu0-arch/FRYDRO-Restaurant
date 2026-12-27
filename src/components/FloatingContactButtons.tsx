import { MessageCircle, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function FloatingContactButtons() {
  const directWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${RESTAURANT_INFO.name}! I would like to enquire about your menu.`
  );

  return (
    <div
      className="fixed right-4 sm:right-6 bottom-5 sm:bottom-6 z-30 flex flex-col gap-3"
      aria-label="Quick contact actions"
    >
      <a
        href={RESTAURANT_INFO.phoneHref}
        aria-label={`Call FRYDRO Restaurant at ${RESTAURANT_INFO.phoneDisplay}`}
        title={`Call ${RESTAURANT_INFO.phoneDisplay}`}
        className="group flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-full bg-[#d94f23] text-white shadow-xl border border-white/15 transition-all duration-200 hover:scale-110 hover:bg-[#c24119] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fbf8f3]"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
      </a>

      <a
        href={directWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with FRYDRO Restaurant on WhatsApp"
        title="Order on WhatsApp"
        className="group flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-full bg-[#25D366] text-[#0c2114] shadow-xl border border-white/20 transition-all duration-200 hover:scale-110 hover:bg-[#20be5b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fbf8f3]"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>
    </div>
  );
}
