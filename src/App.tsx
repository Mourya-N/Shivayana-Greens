import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useInquiryCart } from './hooks/useInquiryCart';
import { Navbar } from './components/Navbar';
import { InquiryCart } from './components/InquiryCart';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { ProductsPage } from './pages/Products';
import { ProductDetailsPage } from './pages/ProductDetails';
import { WholesaleInquiryPage } from './pages/WholesaleInquiry';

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
      <div className="min-h-screen flex flex-col bg-[#FAF8F1] text-[#202820]">
        <Navbar
          cartCount={totalItemCount}
          onOpenCart={() => setIsCartOpen(true)}
        />

        <div className="flex-1">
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
          </Routes>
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
