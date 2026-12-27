import { RESTAURANT_INFO } from '../data/restaurantData';
import type { CartItem } from '../types/restaurant';

export function buildWhatsAppUrl(message: string): string {
  return `${RESTAURANT_INFO.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export function buildOrderWhatsAppMessage(params: {
  items: CartItem[];
  totalAmount: number;
  customerName: string;
  orderType: 'Delivery' | 'Pickup';
  notes?: string;
}): string {
  const { items, totalAmount, customerName, orderType, notes } = params;

  const lines: string[] = [
    `Restaurant: ${RESTAURANT_INFO.name}`,
    '',
    'Hello! I would like to place an order (sample menu pricing):',
    '',
    ...items.map(
      ({ item, quantity }) =>
        `• ${item.name} × ${quantity} = ₹${item.price * quantity}`
    ),
    '',
    `Total Amount: ₹${totalAmount}`,
    `Customer Name: ${customerName.trim() || 'Not provided'}`,
    `Order Type: ${orderType}`,
  ];

  if (notes && notes.trim()) {
    lines.push(`Notes: ${notes.trim()}`);
  }

  lines.push('', `Location: ${RESTAURANT_INFO.fullAddress}`);
  return lines.join('\n');
}
