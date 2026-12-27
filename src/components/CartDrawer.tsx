import { useState } from 'react';
import {
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import type { CartItem } from '../types/restaurant';
import { DietaryIndicator } from './DietaryIndicator';
import {
  buildOrderWhatsAppMessage,
  buildWhatsAppUrl,
} from '../utils/whatsapp';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [orderType, setOrderType] = useState<'Delivery' | 'Pickup'>('Pickup');
  const [nameError, setNameError] = useState('');

  const subtotal = items.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0
  );
  const totalCount = items.reduce((sum, entry) => sum + entry.quantity, 0);

  const handleCheckout = () => {
    if (items.length === 0) return;

    if (!customerName.trim()) {
      setNameError('Please enter your name before opening WhatsApp.');
      return;
    }

    setNameError('');
    const message = buildOrderWhatsAppMessage({
      items,
      totalAmount: subtotal,
      customerName,
      orderType,
    });
    const url = buildWhatsAppUrl(message);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Your FRYDRO Order Cart"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#181512] border-l border-[#2f2a24] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#2f2a24] px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#e05a2b]" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-[#fbf8f3]">
              Your Order
            </h2>
            {totalCount > 0 && (
              <span className="rounded-full bg-[#2a221c] px-2.5 py-0.5 text-xs font-semibold text-[#e05a2b]">
                {totalCount}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[#cfc0aa] hover:bg-[#26211c] hover:text-[#fbf8f3] transition-colors cursor-pointer"
            aria-label="Close order cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#221d18] text-[#9f8d77] mb-4">
                <ShoppingBag className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-semibold text-[#fbf8f3]">
                Your order is empty
              </h3>
              <p className="mt-2 text-sm text-[#cfc0aa] max-w-xs">
                Add your favourite dishes from the menu to send your order
                directly via WhatsApp.
              </p>
              <a
                href="#menu"
                onClick={onClose}
                className="mt-6 inline-flex items-center justify-center rounded-lg bg-[#d94f23] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#c24119] transition-colors"
              >
                Browse Menu
              </a>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(({ item, quantity }) => (
                <div
                  key={item.id}
                  className="flex gap-3.5 rounded-xl border border-[#2c2620] bg-[#201c18] p-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 rounded-lg object-cover shrink-0"
                  />
                  <div className="flex flex-1 flex-col min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <DietaryIndicator type={item.dietary} />
                        <h3 className="text-sm font-semibold text-[#fbf8f3] truncate">
                          {item.name}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        className="text-[#9f8d77] hover:text-red-400 transition-colors p-1 shrink-0 cursor-pointer"
                        aria-label={`Remove ${item.name} from order`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <p className="text-xs text-[#b6a38c] mt-0.5">
                      &#8377;{item.price} each
                    </p>

                    <div className="mt-auto pt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-lg border border-[#3a322a] bg-[#161310]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="p-1.5 text-[#f5efe6] hover:text-[#e05a2b] transition-colors cursor-pointer"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-7 text-center text-xs font-bold text-[#fbf8f3]">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="p-1.5 text-[#f5efe6] hover:text-[#e05a2b] transition-colors cursor-pointer"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-[#fbf8f3]">
                        &#8377;{item.price * quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onClearCart}
                  className="text-xs font-medium text-[#b6a38c] hover:text-red-400 transition-colors cursor-pointer"
                >
                  Clear all items
                </button>
              </div>

              {/* Customer Details */}
              <div className="pt-4 border-t border-[#2f2a24] space-y-4">
                <div>
                  <label
                    htmlFor="customer-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#cfc0aa] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (nameError) setNameError('');
                    }}
                    placeholder="Enter your name"
                    className="w-full rounded-lg border border-[#3a322a] bg-[#141210] px-3.5 py-2.5 text-sm text-[#fbf8f3] placeholder:text-[#7c6e5e] focus:border-[#e05a2b] focus:outline-none"
                  />
                  {nameError && (
                    <p className="mt-1.5 text-xs text-red-400">{nameError}</p>
                  )}
                </div>

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#cfc0aa] mb-2">
                    Order Preference
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    {(['Pickup', 'Delivery'] as const).map((type) => {
                      const active = orderType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setOrderType(type)}
                          className={`rounded-lg border py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'border-[#d94f23] bg-[#d94f23]/20 text-[#fbf8f3]'
                              : 'border-[#3a322a] bg-[#141210] text-[#b6a38c] hover:border-[#e05a2b]/50'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Totals & Checkout */}
        {items.length > 0 && (
          <div className="border-t border-[#2f2a24] bg-[#151210] px-6 py-5 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-[#cfc0aa]">
                <span>Subtotal (sample prices)</span>
                <span>&#8377;{subtotal}</span>
              </div>
              <div className="flex items-center justify-between text-base font-bold text-[#fbf8f3] pt-2 border-t border-[#2a241e]">
                <span>Total Amount</span>
                <span>&#8377;{subtotal}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-5 py-3.5 text-sm font-bold text-[#0e2014] hover:bg-[#20be5b] transition-colors shadow-lg cursor-pointer"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Checkout on WhatsApp
            </button>

            <p className="text-[11px] leading-relaxed text-[#9f8d77] text-center">
              Clicking Checkout opens WhatsApp with your formatted order
              summary. Final pricing, availability, and payment are confirmed
              directly with FRYDRO on WhatsApp.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
