import React, { useState, useEffect } from 'react';
import { type MicrogreenProduct } from '../data/products';
import { type PackSize } from '../utils/pricing';
import { ProductCatalog } from '../components/ProductCatalog';
import { WholesalePricing } from '../components/WholesalePricing';
import { ProductDetailModal } from '../components/ProductDetailModal';

interface ProductsPageProps {
  onAddToInquiry: (product: MicrogreenProduct, packSize: PackSize, qty: number) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({ onAddToInquiry }) => {
  const [selectedProduct, setSelectedProduct] = useState<MicrogreenProduct | null>(
    null
  );

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Our Microgreens Catalog | Shivayana Greens Bangalore';
  }, []);

  return (
    <main className="pt-20">
      <ProductCatalog
        onViewDetails={(product) => setSelectedProduct(product)}
        onAddToInquiry={onAddToInquiry}
      />
      <WholesalePricing onAddToInquiry={onAddToInquiry} />
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToInquiry={onAddToInquiry}
      />
    </main>
  );
};
