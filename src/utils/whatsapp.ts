import { BUSINESS_INFO } from '../data/businessInfo';
import { type CartItem, type OrderPricingSummary, formatINR } from './pricing';

export interface InquiryFormData {
  fullName: string;
  businessName: string;
  businessType: string;
  phone: string;
  email: string;
  requiredProducts: string;
  requiredQuantity: string;
  deliveryFrequency: string;
  interestedInBespoke: boolean;
  additionalRequirements: string;
}

export function buildWhatsAppOrderUrl(
  items: CartItem[],
  summary: OrderPricingSummary,
  customer?: Partial<InquiryFormData>
): string {
  const lines: string[] = [
    `Hello ${BUSINESS_INFO.brandName},`,
    `I would like to submit a HoReCa Wholesale Inquiry:`,
    '',
  ];

  if (customer?.businessName || customer?.fullName) {
    lines.push('*Kitchen / Contact Details:*');
    if (customer.fullName) lines.push(`• Name: ${customer.fullName}`);
    if (customer.businessName) lines.push(`• Business: ${customer.businessName}`);
    if (customer.businessType) lines.push(`• Type: ${customer.businessType}`);
    if (customer.phone) lines.push(`• Phone: ${customer.phone}`);
    if (customer.email) lines.push(`• Email: ${customer.email}`);
    if (customer.deliveryFrequency)
      lines.push(`• Delivery Frequency: ${customer.deliveryFrequency}`);
    if (customer.interestedInBespoke)
      lines.push(`• Bespoke Cultivation: Yes, interested`);
    lines.push('');
  }

  if (items.length > 0) {
    lines.push('*Selected Microgreens:*');
    for (const item of items) {
      const lineTotal = item.unitPrice * item.quantity;
      lines.push(
        `• ${item.name} (${item.packSize}) × ${item.quantity} = ${formatINR(lineTotal)}`
      );
    }
    lines.push('');
    lines.push(`*Total Weight:* ${(summary.totalGrams / 1000).toFixed(2)} kg (${summary.totalGrams}g)`);
    lines.push(`*Estimated Subtotal:* ${formatINR(summary.subtotal)}`);
    if (summary.discountPercent > 0) {
      lines.push(
        `*Volume Benefit (${summary.discountPercent}% off):* -${formatINR(summary.discountAmount)}`
      );
    }
    if (summary.complimentaryDelivery) {
      lines.push(`*Delivery:* Complimentary Delivery (order above 3 kg)`);
    }
    lines.push(`*Estimated Total:* ${formatINR(summary.estimatedTotal)}`);
    if (!summary.meetsStandardMoq) {
      lines.push(`_Note: Under 500g standard MOQ (Kitchen Trial Order inquiry)_`);
    }
  } else if (customer?.requiredProducts) {
    lines.push(`*Required Products:* ${customer.requiredProducts}`);
    if (customer.requiredQuantity) {
      lines.push(`*Required Quantity:* ${customer.requiredQuantity}`);
    }
  }

  if (customer?.additionalRequirements) {
    lines.push('');
    lines.push(`*Additional Notes:* ${customer.additionalRequirements}`);
  }

  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${text}`;
}

export function buildGeneralWhatsAppUrl(message?: string): string {
  const defaultMsg =
    message ||
    `Hello ${BUSINESS_INFO.brandName}, I would like to inquire about wholesale microgreens for our kitchen in Bangalore.`;
  return `https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(defaultMsg)}`;
}

export function buildMailtoUrl(
  subject: string,
  body: string
): string {
  return `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}
