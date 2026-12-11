import { ListingCategory } from '../types/property';

export const DEALER_CONFIG = {
  brandName: 'EstateOne',
  tagline: 'Curated Real Estate Advisory — Indore',
  phoneDisplay: '+91 78040 47274',
  whatsappNumber: '917804047274', // Replace with client's WhatsApp number (with country code, no +)
  email: 'advisory@estateoneindore.in',
  officeAddress: 'Suite 604, Brilliant Titanium, Scheme No. 78, Vijay Nagar, Indore, MP 452010',
  workingHours: 'Mon – Sun: 9:30 AM – 8:00 PM IST',
};

/**
 * Formats INR values cleanly in Indian numbering system (Cr / Lakh / Thousand).
 */
export function formatINR(amount: number, category: ListingCategory = 'Buy'): string {
  if (category === 'Rent') {
    return `₹${amount.toLocaleString('en-IN')}/mo`;
  }
  if (amount >= 10000000) {
    const crores = amount / 10000000;
    return `₹${Number(crores.toFixed(2))} Cr`;
  }
  if (amount >= 100000) {
    const lakhs = amount / 100000;
    return `₹${Number(lakhs.toFixed(2))} Lakh`;
  }
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function formatArea(areaSqFt: number): string {
  return `${areaSqFt.toLocaleString('en-IN')} sq. ft.`;
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${DEALER_CONFIG.whatsappNumber}?text=${encoded}`;
}
