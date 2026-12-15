import { BUSINESS_INFO } from '../data/businessInfo';

export type PackSize = '100g' | '250g';

export interface CartItem {
  productId: string;
  name: string;
  packSize: PackSize;
  unitPrice: number;
  quantity: number;
  image: string;
}

export interface OrderPricingSummary {
  totalGrams: number;
  subtotal: number;
  discountPercent: number;
  discountAmount: number;
  estimatedTotal: number;
  complimentaryDelivery: boolean;
  meetsStandardMoq: boolean;
  gramsToMoq: number;
  gramsToTier1: number;
  gramsToTier2: number;
}

export function formatINR(amount: number): string {
  return `₹ ${amount.toLocaleString('en-IN')}`;
}

export function getPackGrams(packSize: PackSize): number {
  return packSize === '100g' ? 100 : 250;
}

export function calculateOrderPricing(items: CartItem[]): OrderPricingSummary {
  let totalGrams = 0;
  let subtotal = 0;

  for (const item of items) {
    totalGrams += getPackGrams(item.packSize) * item.quantity;
    subtotal += item.unitPrice * item.quantity;
  }

  const {
    tier1ThresholdGrams,
    tier1DiscountPercent,
    tier2ThresholdGrams,
    tier2DiscountPercent,
  } = BUSINESS_INFO.volumeDiscounts;

  let discountPercent = 0;
  let complimentaryDelivery = false;

  if (totalGrams > tier2ThresholdGrams) {
    discountPercent = tier2DiscountPercent;
    complimentaryDelivery = true;
  } else if (totalGrams > tier1ThresholdGrams) {
    discountPercent = tier1DiscountPercent;
  }

  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const estimatedTotal = Math.max(0, subtotal - discountAmount);
  const meetsStandardMoq = totalGrams >= BUSINESS_INFO.moqGrams;

  return {
    totalGrams,
    subtotal,
    discountPercent,
    discountAmount,
    estimatedTotal,
    complimentaryDelivery,
    meetsStandardMoq,
    gramsToMoq: Math.max(0, BUSINESS_INFO.moqGrams - totalGrams),
    gramsToTier1: Math.max(0, tier1ThresholdGrams + 1 - totalGrams),
    gramsToTier2: Math.max(0, tier2ThresholdGrams + 1 - totalGrams),
  };
}
