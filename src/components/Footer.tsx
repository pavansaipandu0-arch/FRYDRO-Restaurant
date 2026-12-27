import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { MENU_CATEGORIES, RESTAURANT_INFO } from '../data/restaurantData';
import type { MenuCategory } from '../types/restaurant';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onSelectCategory: (cat: MenuCategory) => void;
}

export function Footer({ onSelectCategory }: FooterProps) {
  return (
    <footer className="bg-[#110f0d] border-t border-[#28221c] text-[#cfc0aa]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <BrandLogo />
            <p className="text-sm leading-relaxed text-[#b6a38c] max-w-xs">
              Serving delicious flavours, freshly prepared meals, and a
              welcoming dining experience on J.P. Road, Bhimavaram.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fbf8f3] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', href: '#home' },
                { label: 'Menu', href: '#menu' },
                { label: 'About Us', href: '#about' },
                { label: 'Special Offers', href: '#offers' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#e05a2b] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Menu Categories */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fbf8f3] mb-4">
              Menu
            </h3>
            <ul className="grid grid-cols-1 gap-2 text-sm">
              {MENU_CATEGORIES.map((category) => (
                <li key={category}>
                  <a
                    href="#menu"
                    onClick={() => onSelectCategory(category)}
                    className="hover:text-[#e05a2b] transition-colors"
                  >
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fbf8f3] mb-4">
              Contact FRYDRO
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="h-4 w-4 text-[#e05a2b] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">
                  {RESTAURANT_INFO.fullName}, {RESTAURANT_INFO.fullAddress}
                </span>
              </li>
              <li>
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#e05a2b] transition-colors"
                >
                  <Phone
                    className="h-4 w-4 text-[#e05a2b] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{RESTAURANT_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${RESTAURANT_INFO.name}! I would like to connect with you.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#25D366] transition-colors"
                >
                  <MessageCircle
                    className="h-4 w-4 text-[#25D366] shrink-0"
                    aria-hidden="true"
                  />
                  <span>WhatsApp: {RESTAURANT_INFO.phoneDisplay}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-7 border-t border-[#241f1a] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8f7f6c]">
          <p>&copy; 2026 FRYDRO Restaurant. All Rights Reserved.</p>
          <p>Opposite Sonovision, J.P. Road, Bhimavaram, Andhra Pradesh.</p>
        </div>
      </div>
    </footer>
  );
}
