import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'About Us', href: '#about' },
  { label: 'Special Offers', href: '#offers' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#141210]/95 backdrop-blur-md border-b border-[#2f2a24] shadow-lg'
          : 'bg-[#141210]/45 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          <BrandLogo />

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#e8dccb] hover:text-[#e05a2b] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onOpenCart}
              className="relative inline-flex items-center justify-center rounded-lg border border-[#3a332c] bg-[#201c18] p-2.5 text-[#f5efe6] hover:border-[#e05a2b] hover:text-[#e05a2b] transition-colors duration-200 cursor-pointer"
              aria-label={`Open order cart (${cartCount} items)`}
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#e05a2b] px-1 text-[11px] font-bold text-white shadow">
                  {cartCount}
                </span>
              )}
            </button>

            <a
              href="#menu"
              onClick={(e) => {
                if (cartCount > 0) {
                  e.preventDefault();
                  onOpenCart();
                }
              }}
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#d94f23] px-5 py-2.5 text-sm font-semibold text-[#fbf8f3] hover:bg-[#c24119] transition-colors duration-200 shadow-sm"
            >
              Order Now
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex lg:hidden items-center justify-center rounded-lg border border-[#3a332c] bg-[#201c18] p-2.5 text-[#f5efe6] hover:border-[#e05a2b] transition-colors duration-200 cursor-pointer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      <div
        id="mobile-navigation"
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          mobileOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav
          className="border-t border-[#2f2a24] bg-[#161310] px-4 pt-3 pb-6 space-y-1"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="block rounded-lg px-4 py-3 text-base font-medium text-[#f5efe6] hover:bg-[#241f1b] hover:text-[#e05a2b] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 px-4">
            <a
              href="#menu"
              onClick={(e) => {
                handleLinkClick();
                if (cartCount > 0) {
                  e.preventDefault();
                  onOpenCart();
                }
              }}
              className="flex w-full items-center justify-center rounded-lg bg-[#d94f23] px-5 py-3 text-sm font-semibold text-[#fbf8f3] hover:bg-[#c24119] transition-colors"
            >
              Order Now
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
