export interface CommercialTerm {
  id: string;
  title: string;
  description: string;
  highlight: string;
}

export interface BespokeFeature {
  id: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export const BUSINESS_INFO = {
  brandName: 'SHIVAYANA GREENS',
  descriptor: 'FARM-TO-KITCHEN MICROGREENS',
  documentTitle: 'HORECA WHOLESALE RATE CARD',
  effectiveDate: 'June 2026',
  fssaiRegNo: '21226178000947',
  phoneDisplay: '+91 70266 38395',
  phoneRaw: '917026638395',
  email: 'shivayanagreens@gmail.com',
  serviceArea: 'Bangalore',
  serviceAreaFull: 'Bangalore, India',
  overviewStatement:
    'Cultivated in a hygienic, controlled environment using non-GMO seeds and purified RO water. Packed in food-grade, breathable clamshell punnets and moved via cold chain delivery for peak crispness. We also offer dedicated bespoke cultivation tailored to your kitchen’s menu.',
  moqGrams: 500,
  volumeDiscounts: {
    tier1ThresholdGrams: 1000,
    tier1DiscountPercent: 5,
    tier2ThresholdGrams: 3000,
    tier2DiscountPercent: 10,
  },
  harvestLeadTimeDays: 8,
  harvestToDispatchHours: 12,
  chilledShelfLifeDays: '7–10 days',
  qualityReportWindowHours: 4,
  socialLinks: {
    // Paste your official social profile URLs below once created:
    instagram: '',
    facebook: '',
  },
} as const;

export const GROWING_PRINCIPLES = [
  {
    id: 'harvest-first',
    title: 'Harvest-first freshness',
    description:
      'Cut close to delivery so leaves stay crisp, fragrant, and lively.',
  },
  {
    id: 'clean-controlled',
    title: 'Clean, controlled care',
    description:
      'Thoughtful substrate, water, and airflow management for consistent quality tray after tray.',
  },
  {
    id: 'culinary-versatility',
    title: 'Culinary versatility',
    description:
      'Varieties chosen to balance peppery heat, gentle sweetness, earthiness, and visual contrast.',
  },
] as const;

export const PACKAGING_FORMATS = [
  {
    id: '50g-pack',
    size: '50g Pack',
    description:
      'Ideal for individual households, daily meal prep, and first-time buyers.',
  },
  {
    id: '100g-pack',
    size: '100g Pack',
    description:
      'Suited for families, regular consumers, cafes, and culinary garnishes.',
  },
] as const;

export const QUALITY_STANDARDS = [
  {
    id: 'clean-cultivation',
    title: 'Clean Cultivation',
    description:
      'Grown in a controlled environment with strict hygiene protocols and zero synthetic pesticides.',
  },
  {
    id: 'consistent-batch',
    title: 'Consistent Batch Quality',
    description:
      'Uniform germination, dense canopy growth, and careful inspection before packing.',
  },
  {
    id: 'harvest-to-dispatch',
    title: 'Harvest-to-Dispatch Freshness',
    description:
      'Cut and packed close to delivery to retain crispness, natural color, and nutritional density.',
  },
] as const;

export const ADVANTAGES = [
  {
    id: 'naturally-cultivated',
    title: 'Naturally Cultivated',
    description:
      'Hygienic controlled-environment cultivation using non-GMO seeds and purified RO water.',
  },
  {
    id: 'harvest-to-door',
    title: 'Harvest-to-Door Freshness',
    description:
      'Harvest to order and delivered within 12 hours of harvest for a 7–10 day chilled shelf life.',
  },
  {
    id: 'thoughtful-packaging',
    title: 'Thoughtful Packaging',
    description:
      'Food-grade, breathable clamshell punnets designed to protect delicate stems and leaves.',
  },
  {
    id: 'chilled-delivery',
    title: 'Chilled Delivery',
    description:
      'Transported under chilled cold-chain conditions to preserve turgidity, crispness, and food safety.',
  },
  {
    id: 'chef-focused',
    title: 'Chef-Focused Cultivation',
    description:
      'Varieties selected and grown to elevate professional plating, flavor balance, and texture.',
  },
  {
    id: 'bespoke-growing',
    title: 'Bespoke Growing',
    description:
      'Customized cultivation tailored to kitchen menus, leaf size, flavor profile, and visual presentation.',
  },
] as const;

export const BESPOKE_FEATURES: BespokeFeature[] = [
  {
    id: 'specialty-varieties',
    title: 'Specialty & Exotic Varieties',
    description:
      'Custom sowing of rare herbs, edible shoots, and specialty cultivars beyond our core catalog.',
  },
  {
    id: 'tailored-harvest',
    title: 'Tailored Harvest Stage & Custom Blends',
    description:
      'Grown to your exact leaf size, color contrast, and flavor profile.',
  },
  {
    id: 'dedicated-schedule',
    title: 'Dedicated Sowing Schedule',
    description:
      '7–14 days advance lead time with locked-in weekly volumes for tasting menus, banquets, and seasonal launches.',
  },
];

export const COMMERCIAL_TERMS: CommercialTerm[] = [
  {
    id: 'harvest-freshness',
    title: 'Harvest-to-Door Freshness',
    highlight: 'Harvest to Order',
    description:
      'Harvest to order and delivered within 12 hours of harvest for a 7–10 day chilled shelf life.',
  },
  {
    id: 'moq-trial',
    title: 'Minimum Order & Trial Orders',
    highlight: '500g Standard MOQ',
    description:
      'Standard MOQ is 500 g per delivery, while lower-quantity trial orders are welcome for kitchen testing.',
  },
  {
    id: 'volume-benefits',
    title: 'Volume Benefits',
    highlight: '5% & 10% Off Tiers',
    description:
      '5% off on orders above 1 Kg and 10% off + Complimentary Delivery on orders above 3 Kg.',
  },
  {
    id: 'harvest-lead-time',
    title: 'Harvest Lead Time',
    highlight: '8 Days Advance',
    description:
      'Minimum 8 days advance confirmation prior to PO generation to plan sowing and harvest cycles.',
  },
  {
    id: 'cold-chain',
    title: 'Cold Chain Delivery',
    highlight: 'Chilled Transport',
    description:
      'Transported under chilled cold chain conditions to preserve turgidity and food safety.',
  },
  {
    id: 'replacement-policy',
    title: 'Replacement Policy',
    highlight: '4-Hour Reporting',
    description:
      'Report quality concerns within 4 hours with a clear photograph for replacement consideration.',
  },
];

export const GROWING_PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Seed Selection',
    description:
      'Carefully sourced non-GMO seeds selected for culinary vibrancy, germination consistency, and clean flavor.',
  },
  {
    stepNumber: '02',
    title: 'Controlled Cultivation',
    description:
      'Grown indoors in a hygienic, controlled environment using purified RO water.',
  },
  {
    stepNumber: '03',
    title: 'Careful Harvest',
    description:
      'Harvest to order at peak culinary stage and delivered within 12 hours of harvest for crispness and flavor.',
  },
  {
    stepNumber: '04',
    title: 'Fresh Packaging',
    description:
      'Packed in food-grade, breathable clamshell punnets designed for fresh microgreens.',
  },
  {
    stepNumber: '05',
    title: 'Chilled Delivery',
    description:
      'Moved via chilled cold-chain transportation across Bangalore to preserve turgidity and food safety.',
  },
  {
    stepNumber: '06',
    title: 'Kitchen Ready',
    description:
      'Delivered fresh with a 7–10 day chilled shelf life, ready for immediate plating and prep.',
  },
];
