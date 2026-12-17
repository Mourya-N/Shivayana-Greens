import { describe, it, expect } from 'vitest';
import { PRODUCTS } from '../../src/data/products';
import { BUSINESS_INFO } from '../../src/data/businessInfo';
import {
  calculateOrderPricing,
  formatINR,
  type CartItem,
} from '../../src/utils/pricing';
import { parseStoredCart } from '../../src/hooks/useInquiryCart';
import {
  buildWhatsAppOrderUrl,
  buildMailtoUrl,
  type InquiryFormData,
} from '../../src/utils/whatsapp';
import { validateInquiryForm } from '../../src/utils/validation';
import {
  escapeCsvCell,
  buildOrdersCsv,
  createOrderRecord,
} from '../../src/utils/spreadsheet';

const makeItem = (
  productId: string,
  packSize: '100g' | '250g',
  quantity: number
): CartItem => {
  const p = PRODUCTS.find((item) => item.id === productId)!;
  return {
    productId: p.id,
    name: p.name,
    packSize,
    unitPrice: packSize === '100g' ? p.punnet100gPrice : p.bulk250gPrice,
    quantity,
    image: p.image,
  };
};

describe('Official PDF Product Catalog Verification', () => {
  it('contains all 11 official varieties with exact PDF prices', () => {
    expect(PRODUCTS).toHaveLength(11);
    const expected: Record<string, [number, number]> = {
      'white-radish': [130, 300],
      'purple-radish-sango': [140, 325],
      'yellow-mustard': [105, 240],
      'sunflower-shoots': [140, 325],
      'pea-shoots': [140, 325],
      'fenugreek-methi': [115, 265],
      turnip: [125, 290],
      'kohlrabi-purple': [150, 345],
      'brown-millet': [120, 280],
      'red-amaranthus': [155, 360],
      'chefs-signature-mix': [160, 370],
    };

    for (const product of PRODUCTS) {
      expect(expected[product.id]).toBeDefined();
      expect(product.punnet100gPrice).toBe(expected[product.id][0]);
      expect(product.bulk250gPrice).toBe(expected[product.id][1]);
    }
  });

  it('matches official business contact and FSSAI metadata', () => {
    expect(BUSINESS_INFO.phoneRaw).toBe('917026638395');
    expect(BUSINESS_INFO.email).toBe('shivayanagreens@gmail.com');
    expect(BUSINESS_INFO.fssaiRegNo).toBe('21226178000947');
    expect(BUSINESS_INFO.moqGrams).toBe(500);
  });
});

describe('Pricing Engine & Commercial Boundary Rules', () => {
  it('100g: below MOQ, 0% discount', () => {
    const res = calculateOrderPricing([makeItem('white-radish', '100g', 1)]);
    expect(res.totalGrams).toBe(100);
    expect(res.subtotal).toBe(130);
    expect(res.discountPercent).toBe(0);
    expect(res.estimatedTotal).toBe(130);
    expect(res.meetsStandardMoq).toBe(false);
    expect(res.complimentaryDelivery).toBe(false);
  });

  it('250g: below MOQ, 0% discount', () => {
    const res = calculateOrderPricing([makeItem('yellow-mustard', '250g', 1)]);
    expect(res.totalGrams).toBe(250);
    expect(res.subtotal).toBe(240);
    expect(res.discountPercent).toBe(0);
    expect(res.meetsStandardMoq).toBe(false);
  });

  it('400g: below MOQ, 0% discount', () => {
    const res = calculateOrderPricing([makeItem('pea-shoots', '100g', 4)]);
    expect(res.totalGrams).toBe(400);
    expect(res.subtotal).toBe(560);
    expect(res.discountPercent).toBe(0);
    expect(res.meetsStandardMoq).toBe(false);
  });

  it('500g: meets MOQ, 0% discount', () => {
    const res = calculateOrderPricing([makeItem('sunflower-shoots', '250g', 2)]);
    expect(res.totalGrams).toBe(500);
    expect(res.subtotal).toBe(650);
    expect(res.discountPercent).toBe(0);
    expect(res.meetsStandardMoq).toBe(true);
  });

  it('750g: meets MOQ, 0% discount', () => {
    const res = calculateOrderPricing([makeItem('fenugreek-methi', '250g', 3)]);
    expect(res.totalGrams).toBe(750);
    expect(res.subtotal).toBe(795);
    expect(res.discountPercent).toBe(0);
    expect(res.meetsStandardMoq).toBe(true);
  });

  it('Exactly 1kg (1000g): strictly above 1kg required, so 0% discount', () => {
    const res = calculateOrderPricing([makeItem('kohlrabi-purple', '250g', 4)]);
    expect(res.totalGrams).toBe(1000);
    expect(res.subtotal).toBe(1380);
    expect(res.discountPercent).toBe(0);
    expect(res.discountAmount).toBe(0);
    expect(res.estimatedTotal).toBe(1380);
  });

  it('Above 1kg (1100g): 5% discount applied, no complimentary delivery', () => {
    const res = calculateOrderPricing([
      makeItem('white-radish', '250g', 4), // 1000g, 1200
      makeItem('yellow-mustard', '100g', 1), // 100g, 105
    ]);
    expect(res.totalGrams).toBe(1100);
    expect(res.subtotal).toBe(1305);
    expect(res.discountPercent).toBe(5);
    expect(res.discountAmount).toBe(65);
    expect(res.estimatedTotal).toBe(1240);
    expect(res.complimentaryDelivery).toBe(false);
  });

  it('Exactly 3kg (3000g): strictly above 3kg required, so 5% discount only', () => {
    const res = calculateOrderPricing([makeItem('chefs-signature-mix', '250g', 12)]);
    expect(res.totalGrams).toBe(3000);
    expect(res.subtotal).toBe(4440);
    expect(res.discountPercent).toBe(5);
    expect(res.discountAmount).toBe(222);
    expect(res.estimatedTotal).toBe(4218);
    expect(res.complimentaryDelivery).toBe(false);
  });

  it('Above 3kg (3100g): 10% discount + complimentary delivery', () => {
    const res = calculateOrderPricing([
      makeItem('red-amaranthus', '250g', 12), // 3000g, 4320
      makeItem('turnip', '100g', 1), // 100g, 125
    ]);
    expect(res.totalGrams).toBe(3100);
    expect(res.subtotal).toBe(4445);
    expect(res.discountPercent).toBe(10);
    expect(res.discountAmount).toBe(445);
    expect(res.estimatedTotal).toBe(4000);
    expect(res.complimentaryDelivery).toBe(true);
  });

  it('formats INR amounts cleanly', () => {
    expect(formatINR(1380)).toBe('₹ 1,380');
  });
});

describe('LocalStorage Cart Persistence Hardening', () => {
  it('safely drops corrupted, non-array, or invalid cart entries', () => {
    expect(parseStoredCart(null)).toEqual([]);
    expect(parseStoredCart('not-json')).toEqual([]);
    expect(parseStoredCart('{"bad":true}')).toEqual([]);
    expect(
      parseStoredCart(
        JSON.stringify([
          { productId: 'white-radish', name: 'White Radish', packSize: '100g', unitPrice: 130, quantity: -2, image: '/x.webp' },
          { productId: 'pea-shoots', name: 'Pea Shoots', packSize: '500g', unitPrice: 140, quantity: 1, image: '/y.webp' },
          { productId: 'turnip', name: 'Turnip', packSize: '100g', unitPrice: 125, quantity: 2, image: '/z.webp' },
        ])
      )
    ).toEqual([
      {
        productId: 'turnip',
        name: 'Turnip',
        packSize: '100g',
        unitPrice: 125,
        quantity: 2,
        image: '/z.webp',
      },
    ]);
  });
});

describe('WhatsApp, Email & Form Validation', () => {
  it('encodes special characters and includes totals in WhatsApp URL', () => {
    const items = [makeItem('chefs-signature-mix', '250g', 5)]; // 1250g -> 5% off
    const summary = calculateOrderPricing(items);
    const url = buildWhatsAppOrderUrl(items, summary, {
      fullName: 'Chef Aarav & Co.',
      businessName: 'Verde Bistro',
      phone: '+91 98765 43210',
    });

    expect(url.startsWith('https://wa.me/917026638395?text=')).toBe(true);
    const decoded = decodeURIComponent(url.split('?text=')[1]);
    expect(decoded).toContain('Chef Aarav & Co.');
    expect(decoded).toContain('Verde Bistro');
    expect(decoded).toContain('Chef’s Signature Mix (250g) × 5');
    expect(decoded).toContain('Volume Benefit (5% off)');
  });

  it('generates valid mailto link', () => {
    const mailto = buildMailtoUrl('Test & Quote', 'Line 1\nLine 2');
    expect(mailto.startsWith('mailto:shivayanagreens@gmail.com?subject=')).toBe(true);
  });

  it('validates inquiry form fields accurately', () => {
    const emptyErrors = validateInquiryForm({
      fullName: '',
      businessName: '',
      businessType: '',
      phone: '123',
      email: 'bad-email',
      requiredProducts: '',
      requiredQuantity: '',
      deliveryFrequency: '',
      interestedInBespoke: false,
      additionalRequirements: '',
    });
    expect(Object.keys(emptyErrors)).toHaveLength(8);

    const validData: InquiryFormData = {
      fullName: 'Chef Riya',
      businessName: 'Botanica Kitchen',
      businessType: 'Fine Dining Restaurant',
      phone: '+91 98450 12345',
      email: 'riya@botanica.in',
      requiredProducts: 'Purple Radish (Sango), Pea Shoots',
      requiredQuantity: '1.5 kg',
      deliveryFrequency: 'Weekly',
      interestedInBespoke: true,
      additionalRequirements: 'Morning delivery preferred',
    };
    expect(validateInquiryForm(validData)).toEqual({});
  });
});

describe('Spreadsheet & CSV Export Safety', () => {
  it('neutralizes CSV formula injection and escapes quotes', () => {
    expect(escapeCsvCell('=SUM(A1:A2)')).toBe('"\'=SUM(A1:A2)"');
    expect(escapeCsvCell('+91 98765')).toBe('"\'+91 98765"');
    expect(escapeCsvCell('Chef "Aarav"')).toBe('"Chef ""Aarav"""');
  });

  it('builds UTF-8 BOM CSV with header and order row', () => {
    const items = [makeItem('white-radish', '250g', 2)];
    const summary = calculateOrderPricing(items);
    const record = createOrderRecord(
      {
        fullName: 'Chef Riya',
        businessName: 'Botanica Kitchen',
        businessType: 'Fine Dining Restaurant',
        phone: '9845012345',
        email: 'riya@botanica.in',
        requiredProducts: 'White Radish',
        requiredQuantity: '500g',
        deliveryFrequency: 'Weekly',
        interestedInBespoke: false,
        additionalRequirements: '',
      },
      items,
      summary
    );

    const csv = buildOrdersCsv([record]);
    expect(csv.startsWith('\uFEFF')).toBe(true);
    expect(csv).toContain('"Order Ref"');
    expect(csv).toContain('"Botanica Kitchen"');
    expect(csv).toContain('"White Radish (250g x 2)"');
    expect(csv).toContain('"600"');
  });
});
