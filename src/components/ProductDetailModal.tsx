import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ExternalLink, Sprout, ThermometerSnowflake } from 'lucide-react';
import { type MicrogreenProduct } from '../data/products';
import { BUSINESS_INFO } from '../data/businessInfo';
import { type PackSize, formatINR } from '../utils/pricing';

interface ProductDetailModalProps {
  product: MicrogreenProduct | null;
  onClose: () => void;
  onAddToInquiry: (product: MicrogreenProduct, packSize: PackSize, qty: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToInquiry,
}) => {
  const [packSize, setPackSize] = useState<PackSize>('100g');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setPackSize('100g');
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (product) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#153D2B]/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 w-full max-w-3xl overflow-hidden rounded-3xl bg-[#FAF8F1] shadow-2xl ring-1 ring-black/10 max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#153D2B] shadow-sm hover:bg-white transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Image side */}
              <div className="relative bg-[#F1F8F0] min-h-64 md:min-h-full">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Details side */}
              <div className="p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DDF2E3] px-3 py-1 text-[11px] font-semibold text-[#153D2B]">
                    <Sprout className="h-3.5 w-3.5 text-[#286B45]" />
                    {product.category}
                  </span>

                  <h2
                    id="product-modal-title"
                    className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#153D2B]"
                  >
                    {product.name}
                  </h2>

                  <p className="mt-3 text-sm sm:text-base text-[#202820]/85 leading-relaxed">
                    {product.flavorProfile}
                  </p>

                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#286B45]">
                      Visual &amp; Culinary Notes
                    </p>
                    <p className="mt-1 text-sm text-[#202820]/75">
                      {product.visualAccent}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {product.culinaryPairings.map((pairing) => (
                        <span
                          key={pairing}
                          className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#153D2B] ring-1 ring-[#153D2B]/10"
                        >
                          {pairing}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Pack Size Selection */}
                  <div className="mt-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#202820]/65">
                      Select Pack Size
                    </p>
                    <div className="mt-2 grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setPackSize('100g')}
                        className={`rounded-2xl border p-3 text-left transition-all cursor-pointer ${
                          packSize === '100g'
                            ? 'border-[#153D2B] bg-white ring-2 ring-[#DDF2E3]'
                            : 'border-[#153D2B]/15 bg-white/60'
                        }`}
                      >
                        <span className="block text-xs text-[#202820]/70">100g Punnet</span>
                        <span className="mt-0.5 block text-lg font-bold text-[#153D2B]">
                          {formatINR(product.punnet100gPrice)}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPackSize('250g')}
                        className={`rounded-2xl border p-3 text-left transition-all cursor-pointer ${
                          packSize === '250g'
                            ? 'border-[#153D2B] bg-white ring-2 ring-[#DDF2E3]'
                            : 'border-[#153D2B]/15 bg-white/60'
                        }`}
                      >
                        <span className="block text-xs text-[#202820]/70">Bulk 250g</span>
                        <span className="mt-0.5 block text-lg font-bold text-[#153D2B]">
                          {formatINR(product.bulk250gPrice)}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#202820]/65">
                      Quantity
                    </span>
                    <div className="inline-flex items-center gap-3 rounded-full border border-[#153D2B]/15 bg-white px-3 py-1.5">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="rounded-full p-1 text-[#153D2B] hover:bg-[#F1F8F0] cursor-pointer"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="min-w-6 text-center text-sm font-bold text-[#153D2B]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => q + 1)}
                        aria-label="Increase quantity"
                        className="rounded-full p-1 text-[#153D2B] hover:bg-[#F1F8F0] cursor-pointer"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-7 space-y-3">
                  <button
                    type="button"
                    onClick={() => {
                      onAddToInquiry(product, packSize, quantity);
                      onClose();
                    }}
                    className="w-full rounded-full bg-[#153D2B] py-3.5 px-6 text-sm font-semibold text-white shadow-sm hover:bg-[#286B45] transition-colors cursor-pointer"
                  >
                    Add {quantity} × {packSize} to Inquiry Cart —{' '}
                    {formatINR(
                      (packSize === '100g'
                        ? product.punnet100gPrice
                        : product.bulk250gPrice) * quantity
                    )}
                  </button>

                  <div className="flex items-center justify-between text-xs text-[#202820]/70 pt-1">
                    <span className="inline-flex items-center gap-1.5">
                      <ThermometerSnowflake className="h-3.5 w-3.5 text-[#286B45]" />
                      {BUSINESS_INFO.chilledShelfLifeDays} chilled shelf life
                    </span>
                    <Link
                      to={`/products/${product.slug}`}
                      onClick={onClose}
                      className="inline-flex items-center gap-1 font-semibold text-[#286B45] hover:text-[#153D2B]"
                    >
                      Full Page
                      <ExternalLink className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
