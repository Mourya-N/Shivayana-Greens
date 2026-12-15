import React, { useState, useEffect } from 'react';
import { type MicrogreenProduct } from '../data/products';
import { type CartItem, type OrderPricingSummary, type PackSize } from '../utils/pricing';
import { Hero } from '../components/Hero';
import { BrandStory } from '../components/BrandStory';
import { ProductCatalog } from '../components/ProductCatalog';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { ChefSection } from '../components/ChefSection';
import { BespokeCultivation } from '../components/BespokeCultivation';
import { GrowingProcess } from '../components/GrowingProcess';
import { WholesalePricing } from '../components/WholesalePricing';
import { ContactSection } from '../components/ContactSection';
import { ProductDetailModal } from '../components/ProductDetailModal';

interface HomeProps {
  cartItems: CartItem[];
  cartPricing: OrderPricingSummary;
  onAddToInquiry: (product: MicrogreenProduct, packSize: PackSize, qty: number) => void;
}

export const Home: React.FC<HomeProps> = ({
  cartItems,
  cartPricing,
  onAddToInquiry,
}) => {
  const [selectedProduct, setSelectedProduct] = useState<MicrogreenProduct | null>(
    null
  );
  const [preselectBespoke, setPreselectBespoke] = useState(false);

  useEffect(() => {
    document.title =
      'Shivayana Greens | Farm-to-Kitchen Microgreens in Bangalore';
  }, []);

  const handleRequestBespoke = () => {
    setPreselectBespoke(true);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      <Hero />
      <BrandStory />
      <ProductCatalog
        onViewDetails={(product) => setSelectedProduct(product)}
        onAddToInquiry={onAddToInquiry}
      />
      <WhyChooseUs />
      <ChefSection onRequestBespoke={handleRequestBespoke} />
      <BespokeCultivation onDiscussBespoke={handleRequestBespoke} />
      <GrowingProcess />
      <WholesalePricing onAddToInquiry={onAddToInquiry} />
      <ContactSection
        cartItems={cartItems}
        cartPricing={cartPricing}
        preselectBespoke={preselectBespoke}
      />
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToInquiry={onAddToInquiry}
      />
    </main>
  );
};
