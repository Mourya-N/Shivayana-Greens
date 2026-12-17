import { type CartItem, type OrderPricingSummary } from './pricing';
import { type InquiryFormData } from './whatsapp';

export interface OrderRecord {
  id: string;
  timestamp: string;
  fullName: string;
  businessName: string;
  businessType: string;
  phone: string;
  email: string;
  requiredProducts: string;
  requiredQuantity: string;
  totalGrams: number;
  estimatedSubtotal: number;
  discountPercent: number;
  estimatedTotal: number;
  complimentaryDelivery: boolean;
  deliveryFrequency: string;
  interestedInBespoke: boolean;
  additionalRequirements: string;
}

const ORDERS_STORAGE_KEY = 'shivayana_greens_recorded_orders_v1';

/**
 * Neutralize spreadsheet formula injection (=, +, -, @, tab, CR) and escape CSV quotes.
 */
export function escapeCsvCell(value: string | number | boolean): string {
  const raw = String(value ?? '');
  const neutralized = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

export function createOrderRecord(
  form: InquiryFormData,
  cartItems: CartItem[],
  pricing: OrderPricingSummary
): OrderRecord {
  const productsText =
    cartItems.length > 0
      ? cartItems
          .map((i) => `${i.name} (${i.packSize} x ${i.quantity})`)
          .join('; ')
      : form.requiredProducts;

  return {
    id: `SG-${Date.now().toString(36).toUpperCase()}`,
    timestamp: new Date().toISOString(),
    fullName: form.fullName.trim(),
    businessName: form.businessName.trim(),
    businessType: form.businessType.trim(),
    phone: form.phone.trim(),
    email: form.email.trim(),
    requiredProducts: productsText,
    requiredQuantity: form.requiredQuantity.trim(),
    totalGrams: pricing.totalGrams,
    estimatedSubtotal: pricing.subtotal,
    discountPercent: pricing.discountPercent,
    estimatedTotal: pricing.estimatedTotal,
    complimentaryDelivery: pricing.complimentaryDelivery,
    deliveryFrequency: form.deliveryFrequency.trim(),
    interestedInBespoke: form.interestedInBespoke,
    additionalRequirements: form.additionalRequirements.trim(),
  };
}

export function getRecordedOrders(): OrderRecord[] {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is OrderRecord =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as OrderRecord).id === 'string' &&
        typeof (item as OrderRecord).businessName === 'string'
    );
  } catch {
    return [];
  }
}

export function saveOrderRecord(record: OrderRecord): OrderRecord[] {
  const existing = getRecordedOrders();
  const updated = [record, ...existing].slice(0, 200);
  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota or privacy mode errors
  }
  return updated;
}

export function buildOrdersCsv(records: OrderRecord[]): string {
  const headers = [
    'Order Ref',
    'Timestamp (ISO)',
    'Full Name',
    'Business Name',
    'Business Type',
    'Phone / WhatsApp',
    'Email',
    'Required Products',
    'Required Quantity',
    'Cart Weight (g)',
    'Subtotal (INR)',
    'Volume Discount (%)',
    'Estimated Total (INR)',
    'Complimentary Delivery',
    'Delivery Frequency',
    'Bespoke Cultivation',
    'Additional Requirements',
  ];

  const rows = records.map((r) =>
    [
      r.id,
      r.timestamp,
      r.fullName,
      r.businessName,
      r.businessType,
      r.phone,
      r.email,
      r.requiredProducts,
      r.requiredQuantity,
      r.totalGrams,
      r.estimatedSubtotal,
      r.discountPercent,
      r.estimatedTotal,
      r.complimentaryDelivery ? 'Yes' : 'No',
      r.deliveryFrequency,
      r.interestedInBespoke ? 'Yes' : 'No',
      r.additionalRequirements,
    ]
      .map(escapeCsvCell)
      .join(',')
  );

  // UTF-8 BOM ensures ₹ symbol renders cleanly when opened in Microsoft Excel
  return `\uFEFF${[headers.map(escapeCsvCell).join(','), ...rows].join('\r\n')}`;
}

export function downloadOrdersCsv(
  records: OrderRecord[],
  filename = 'shivayana-greens-orders.csv'
): void {
  if (records.length === 0) return;
  const csv = buildOrdersCsv(records);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export async function submitOrderToGoogleSheet(
  record: OrderRecord
): Promise<'sent' | 'not_configured' | 'failed'> {
  const webhookUrl = import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  if (!webhookUrl) return 'not_configured';

  try {
    await fetch(webhookUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(record),
    });
    return 'sent';
  } catch {
    return 'failed';
  }
}
