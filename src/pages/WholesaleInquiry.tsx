import React, { useEffect } from 'react';
import { type CartItem, type OrderPricingSummary } from '../utils/pricing';
import { ContactSection } from '../components/ContactSection';

interface WholesaleInquiryPageProps {
  cartItems: CartItem[];
  cartPricing: OrderPricingSummary;
}

export const WholesaleInquiryPage: React.FC<WholesaleInquiryPageProps> = ({
  cartItems,
  cartPricing,
}) => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Request Wholesale Quote | Shivayana Greens Bangalore';
  }, []);

  return (
    <main className="pt-20">
      <ContactSection cartItems={cartItems} cartPricing={cartPricing} />
    </main>
  );
};
