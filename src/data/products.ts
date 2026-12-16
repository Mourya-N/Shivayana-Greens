export type FlavorCategory =
  | 'All'
  | 'Peppery & Spicy'
  | 'Sweet & Mild'
  | 'Earthy & Aromatic'
  | 'Signature Blend';

export interface MicrogreenProduct {
  id: string;
  slug: string;
  name: string;
  flavorProfile: string;
  punnet100gPrice: number;
  bulk250gPrice: number;
  category: Exclude<FlavorCategory, 'All'>;
  visualAccent: string;
  stemColor: string;
  culinaryPairings: string[];
  image: string;
}

export const PRODUCTS: MicrogreenProduct[] = [
  {
    id: 'white-radish',
    slug: 'white-radish',
    name: 'White Radish',
    flavorProfile:
      'Crisp, peppery bite with vibrant pink stems for high-contrast plating',
    punnet100gPrice: 130,
    bulk250gPrice: 300,
    category: 'Peppery & Spicy',
    visualAccent: 'Vibrant pink stems & crisp green leaves',
    stemColor: '#E18A9A',
    culinaryPairings: ['Fine dining plating', 'Cold appetizers', 'Artisan sandwiches'],
    image: '/images/products/white-radish.webp',
  },
  {
    id: 'purple-radish-sango',
    slug: 'purple-radish-sango',
    name: 'Purple Radish (Sango)',
    flavorProfile:
      'Bold spicy heat; deep violet leaves ideal for gourmet garnishes',
    punnet100gPrice: 140,
    bulk250gPrice: 325,
    category: 'Peppery & Spicy',
    visualAccent: 'Deep violet leaves & rich purple stems',
    stemColor: '#6D3B6E',
    culinaryPairings: ['Gourmet garnishes', 'Crudo & tartare', 'Tasting menus'],
    image: '/images/products/purple-radish-sango.webp',
  },
  {
    id: 'yellow-mustard',
    slug: 'yellow-mustard',
    name: 'Yellow Mustard',
    flavorProfile:
      'Sharp, wasabi-like kick; pairs with meats, sushi, and fusion plates',
    punnet100gPrice: 105,
    bulk250gPrice: 240,
    category: 'Peppery & Spicy',
    visualAccent: 'Bright chartreuse leaves & crisp pale stems',
    stemColor: '#98B44B',
    culinaryPairings: ['Grilled meats', 'Sushi & sashimi', 'Asian fusion plates'],
    image: '/images/products/yellow-mustard.webp',
  },
  {
    id: 'sunflower-shoots',
    slug: 'sunflower-shoots',
    name: 'Sunflower Shoots',
    flavorProfile:
      'Nutty, crunchy, and succulent; adds structure to salads and wraps',
    punnet100gPrice: 140,
    bulk250gPrice: 325,
    category: 'Sweet & Mild',
    visualAccent: 'Broad vibrant green leaves & thick succulent stems',
    stemColor: '#5B9A5D',
    culinaryPairings: ['Gourmet salads', 'Restaurant wraps', 'Grain bowls'],
    image: '/images/products/sunflower-shoots.webp',
  },
  {
    id: 'pea-shoots',
    slug: 'pea-shoots',
    name: 'Pea Shoots',
    flavorProfile:
      'Sweet, fresh green pea flavor with delicate, graceful tendrils',
    punnet100gPrice: 140,
    bulk250gPrice: 325,
    category: 'Sweet & Mild',
    visualAccent: 'Graceful curling tendrils & sweet emerald leaves',
    stemColor: '#68A86B',
    culinaryPairings: ['Fine dining garnishes', 'Soups & risottos', 'Seafood plates'],
    image: '/images/products/pea-shoots.webp',
  },
  {
    id: 'fenugreek-methi',
    slug: 'fenugreek-methi',
    name: 'Fenugreek (Methi)',
    flavorProfile:
      'Mildly bitter, aromatic notes; complements Indian & modern cuisine',
    punnet100gPrice: 115,
    bulk250gPrice: 265,
    category: 'Earthy & Aromatic',
    visualAccent: 'Delicate oval emerald leaves & slender stems',
    stemColor: '#286B45',
    culinaryPairings: ['Modern Indian cuisine', 'Curries & kebabs', 'Spiced flatbreads'],
    image: '/images/products/fenugreek-methi.webp',
  },
  {
    id: 'turnip',
    slug: 'turnip',
    name: 'Turnip',
    flavorProfile:
      'Mildly sweet, earthy, tender greens suited for delicate plating',
    punnet100gPrice: 125,
    bulk250gPrice: 290,
    category: 'Earthy & Aromatic',
    visualAccent: 'Tender bright green leaves & fine delicate stems',
    stemColor: '#7DB275',
    culinaryPairings: ['Delicate plating', 'Roasted vegetables', 'Herb salads'],
    image: '/images/products/turnip.webp',
  },
  {
    id: 'kohlrabi-purple',
    slug: 'kohlrabi-purple',
    name: 'Kohlrabi (Purple)',
    flavorProfile:
      'Crisp, mildly sweet cabbage notes with striking purple stems',
    punnet100gPrice: 150,
    bulk250gPrice: 345,
    category: 'Sweet & Mild',
    visualAccent: 'Striking purple stems & crisp blue-green leaves',
    stemColor: '#8B4A7C',
    culinaryPairings: ['Slaws & salads', 'Gourmet burgers', 'Savory tarts'],
    image: '/images/products/kohlrabi-purple.webp',
  },
  {
    id: 'brown-millet',
    slug: 'brown-millet',
    name: 'Brown Millet',
    flavorProfile:
      'Mild, earthy flavor with fine-textured blades for visual height',
    punnet100gPrice: 120,
    bulk250gPrice: 280,
    category: 'Earthy & Aromatic',
    visualAccent: 'Fine-textured upright blades for architectural height',
    stemColor: '#8C7355',
    culinaryPairings: ['Architectural plating', 'Broths & bowls', 'Contemporary plates'],
    image: '/images/products/brown-millet.webp',
  },
  {
    id: 'red-amaranthus',
    slug: 'red-amaranthus',
    name: 'Red Amaranthus',
    flavorProfile:
      'Mild, earthy sweetness with delicate, tender leaves and vibrant magenta-red stems',
    punnet100gPrice: 155,
    bulk250gPrice: 360,
    category: 'Earthy & Aromatic',
    visualAccent: 'Vibrant magenta-red stems & ruby-tinted tender leaves',
    stemColor: '#B8335A',
    culinaryPairings: ['Desserts & patisserie', 'Fine dining plating', 'Cheese & charcuterie'],
    image: '/images/products/red-amaranthus.webp',
  },
  {
    id: 'chefs-signature-mix',
    slug: 'chefs-signature-mix',
    name: 'Chef’s Signature Mix',
    flavorProfile:
      'Curated multi-variety blend balancing color, texture, and flavor',
    punnet100gPrice: 160,
    bulk250gPrice: 370,
    category: 'Signature Blend',
    visualAccent: 'Balanced multi-color blend of greens, purples & pinks',
    stemColor: '#153D2B',
    culinaryPairings: ['All-purpose garnish', 'Signature salads', 'Banquet plating'],
    image: '/images/products/chefs-signature-mix.webp',
  },
];

export const FLAVOR_CATEGORIES: FlavorCategory[] = [
  'All',
  'Peppery & Spicy',
  'Sweet & Mild',
  'Earthy & Aromatic',
  'Signature Blend',
];
