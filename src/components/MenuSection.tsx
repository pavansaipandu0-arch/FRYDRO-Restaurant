import { useMemo, useState } from 'react';
import { Minus, Plus, ShoppingBag, Info } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/restaurantData';
import type { CartItem, MenuCategory, MenuItem } from '../types/restaurant';
import { DietaryIndicator } from './DietaryIndicator';

interface MenuSectionProps {
  cart: CartItem[];
  activeCategory: MenuCategory | 'All';
  onSelectCategory: (cat: MenuCategory | 'All') => void;
  onAddItem: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onOpenCart: () => void;
}

export function MenuSection({
  cart,
  activeCategory,
  onSelectCategory,
  onAddItem,
  onUpdateQuantity,
  onOpenCart,
}: MenuSectionProps) {
  const [dietFilter, setDietFilter] = useState<'all' | 'veg' | 'non-veg'>('all');

  const cartMap = useMemo(() => {
    const map = new Map<string, number>();
    cart.forEach((entry) => map.set(entry.item.id, entry.quantity));
    return map;
  }, [cart]);

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchCategory =
        activeCategory === 'All' || item.category === activeCategory;
      const matchDiet = dietFilter === 'all' || item.dietary === dietFilter;
      return matchCategory && matchDiet;
    });
  }, [activeCategory, dietFilter]);

  const totalCartItems = cart.reduce((sum, entry) => sum + entry.quantity, 0);
  const totalCartPrice = cart.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0
  );

  return (
    <section
      id="menu"
      className="relative bg-[#141210] py-20 sm:py-24 lg:py-28 border-t border-[#241f1b]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e05a2b] mb-3">
              Curated Kitchen Selection
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#fbf8f3] leading-tight">
              Our Menu
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#cfc0aa] leading-relaxed">
              Browse freshly prepared favourites across starters, burgers,
              fried rice, noodles, main courses, biryani, beverages, and
              desserts.
            </p>
          </div>

          {/* Dietary Filter */}
          <div className="flex items-center gap-2 self-start lg:self-end">
            {(['all', 'veg', 'non-veg'] as const).map((filter) => {
              const active = dietFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setDietFilter(filter)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                    active
                      ? 'border-[#e05a2b] bg-[#e05a2b] text-white'
                      : 'border-[#332d26] bg-[#1d1915] text-[#cfc0aa] hover:border-[#e05a2b]/60 hover:text-[#fbf8f3]'
                  }`}
                >
                  {filter === 'all' ? 'All' : filter === 'veg' ? 'Veg' : 'Non-Veg'}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clear Sample Menu Notice */}
        <div className="mb-8 flex items-start gap-3 rounded-xl border border-[#3a3128] bg-[#1b1714] px-4 py-3 text-xs sm:text-sm text-[#e0d4be]">
          <Info className="h-4 w-4 text-[#e05a2b] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong className="text-[#fbf8f3]">Sample Menu Notice:</strong>{' '}
            Menu items and prices shown below are editable samples in Indian
            Rupees (&#8377;) until FRYDRO&apos;s final printed menu and pricing
            are confirmed. Please confirm availability when ordering on WhatsApp.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          className="mb-10 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2"
          role="tablist"
          aria-label="Menu categories"
        >
          {(['All', ...MENU_CATEGORIES] as const).map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category)}
                className={`shrink-0 rounded-lg border px-4 py-2.5 text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'border-[#d94f23] bg-[#d94f23] text-[#fbf8f3] shadow-sm'
                    : 'border-[#2f2a24] bg-[#1b1714] text-[#d6c8b4] hover:border-[#e05a2b]/60 hover:text-[#fbf8f3]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="rounded-2xl border border-[#2f2a24] bg-[#1b1714] py-16 px-6 text-center">
            <p className="font-display text-xl text-[#fbf8f3]">
              No dishes match this filter
            </p>
            <p className="mt-2 text-sm text-[#cfc0aa]">
              Try switching back to &ldquo;All&rdquo; to explore the complete
              sample menu.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('All');
                setDietFilter('all');
              }}
              className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#d94f23] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#c24119] transition-colors cursor-pointer"
            >
              Show All Dishes
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredItems.map((item) => {
              const qty = cartMap.get(item.id) ?? 0;
              return (
                <article
                  key={item.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#2b251f] bg-[#1c1814] shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[#e05a2b]/50 hover:shadow-xl"
                >
                  {/* Food Image */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#241f1b]">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="rounded-md bg-[#141210]/85 backdrop-blur-sm px-1.5 py-1 flex items-center shadow">
                        <DietaryIndicator type={item.dietary} />
                      </span>
                    </div>
                    {item.badge && (
                      <span className="absolute top-3 right-3 rounded-md bg-[#d94f23]/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-[#fbf8f3] leading-snug">
                        {item.name}
                      </h3>
                    </div>

                    <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-[#b6a38c]">
                      {item.category}
                    </p>

                    <p className="mt-2.5 text-sm text-[#cfc0aa] leading-relaxed line-clamp-3 flex-1">
                      {item.description}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#2d2721] flex items-center justify-between gap-3">
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-[#9f8d77]">
                          Sample Price
                        </span>
                        <span className="text-lg font-bold text-[#f5efe6]">
                          &#8377;{item.price}
                        </span>
                      </div>

                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => onAddItem(item)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#d94f23] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#c24119] transition-colors cursor-pointer"
                          aria-label={`Add ${item.name} to order`}
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          Add to Order
                        </button>
                      ) : (
                        <div className="inline-flex items-center rounded-lg border border-[#e05a2b] bg-[#2a211b]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="p-2 text-[#f5efe6] hover:text-[#e05a2b] transition-colors cursor-pointer"
                            aria-label={`Decrease quantity of ${item.name}`}
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-7 text-center text-sm font-bold text-[#fbf8f3]">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="p-2 text-[#f5efe6] hover:text-[#e05a2b] transition-colors cursor-pointer"
                            aria-label={`Increase quantity of ${item.name}`}
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Sticky Inline Cart Summary Banner when items are added */}
        {totalCartItems > 0 && (
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-[#e05a2b]/40 bg-[#201915] px-6 py-4 shadow-lg">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d94f23] text-white shrink-0">
                <ShoppingBag className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#fbf8f3]">
                  {totalCartItems} {totalCartItems === 1 ? 'item' : 'items'} in
                  your order
                </p>
                <p className="text-xs text-[#cfc0aa]">
                  Estimated subtotal: &#8377;{totalCartPrice} (sample pricing)
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenCart}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-[#d94f23] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#c24119] transition-colors cursor-pointer"
            >
              View Order &amp; Checkout
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
