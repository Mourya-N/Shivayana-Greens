import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useInquiryCart } from './hooks/useInquiryCart';
import { Navbar } from './components/Navbar';
import { InquiryCart } from './components/InquiryCart';
import { Footer } from './components/Footer';
import { LogoIntroOverlay } from './components/LogoIntroOverlay';
import { Home } from './pages/Home';

const ProductsPage = lazy(() =>
  import('./pages/Products').then((m) => ({ default: m.ProductsPage }))
);
const ProductDetailsPage = lazy(() =>
  import('./pages/ProductDetails').then((m) => ({ default: m.ProductDetailsPage }))
);
const WholesaleInquiryPage = lazy(() =>
  import('./pages/WholesaleInquiry').then((m) => ({
    default: m.WholesaleInquiryPage,
  }))
);
const LogoRevealPage = lazy(() =>
  import('./pages/LogoReveal').then((m) => ({ default: m.LogoRevealPage }))
);

export function App() {
  const {
    items,
    pricing,
    totalItemCount,
    isCartOpen,
    setIsCartOpen,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  } = useInquiryCart();

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-[#FAF8F1] text-[#202820] overflow-x-clip">
        <LogoIntroOverlay />
        <Navbar
          cartCount={totalItemCount}
          onOpenCart={() => setIsCartOpen(true)}
        />

        <div className="flex-1">
          <Suspense
            fallback={
              <div className="min-h-[60vh] flex items-center justify-center pt-24 text-sm font-medium text-[#286B45]">
                Loading Shivayana Greens...
              </div>
            }
          >
            <Routes>
              <Route
                path="/"
                element={
                  <Home
                    cartItems={items}
                    cartPricing={pricing}
                    onAddToInquiry={addItem}
                  />
                }
              />
              <Route
                path="/products"
                element={<ProductsPage onAddToInquiry={addItem} />}
              />
              <Route
                path="/products/:slug"
                element={<ProductDetailsPage onAddToInquiry={addItem} />}
              />
              <Route
                path="/wholesale-inquiry"
                element={
                  <WholesaleInquiryPage cartItems={items} cartPricing={pricing} />
                }
              />
              <Route path="/logo-reveal" element={<LogoRevealPage />} />
            </Routes>
          </Suspense>
        </div>

        <Footer />

        <InquiryCart
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={items}
          pricing={pricing}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeItem}
          onClearCart={clearCart}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
