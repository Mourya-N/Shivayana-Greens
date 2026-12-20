import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Plus, Minus, Sprout, ThermometerSnowflake, Check } from 'lucide-react';
import { PRODUCTS, type MicrogreenProduct } from '../data/products';
import { BUSINESS_INFO } from '../data/businessInfo';
import { type PackSize, formatINR } from '../utils/pricing';

interface ProductDetailsProps {
  onAddToInquiry: (product: MicrogreenProduct, packSize: PackSize, qty: number) => void;
}

export const ProductDetailsPage: React.FC<ProductDetailsProps> = ({
  onAddToInquiry,
}) => {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug);

  const [packSize, setPackSize] = useState<PackSize>('100g');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (product) {
      document.title = `${product.name} Microgreens | Shivayana Greens Bangalore`;
    }
  }, [product]);

  if (!product) {
    return (
      <main className="pt-32 pb-24 px-4 text-center min-h-[70vh]">
        <h1 className="font-display text-4xl font-semibold text-[#153D2B]">
          Variety Not Found
        </h1>
        <p className="mt-3 text-sm text-[#202820]/75">
          Explore all 11 microgreen varieties in our HoReCa catalog.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#153D2B] px-6 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Catalog
        </Link>
      </main>
    );
  }

  const unitPrice =
    packSize === '100g' ? product.punnet100gPrice : product.bulk250gPrice;

  const handleAdd = () => {
    onAddToInquiry(product, packSize, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <main className="pt-28 pb-24 bg-[#FAF8F1] min-h-screen">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#286B45] hover:text-[#153D2B]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to All Microgreens
        </Link>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 rounded-3xl overflow-hidden bg-white shadow-lg ring-1 ring-[#153D2B]/10">
            <img
              src={product.image}
              alt={`${product.name} microgreens`}
              className="w-full aspect-[4/3] object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DDF2E3] px-3.5 py-1 text-xs font-semibold text-[#153D2B]">
                <Sprout className="h-3.5 w-3.5 text-[#286B45]" />
                {product.category}
              </span>
              <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#153D2B]">
                {product.name}
              </h1>
              <p className="mt-3 text-base sm:text-lg text-[#202820]/85 leading-relaxed">
                {product.flavorProfile}
              </p>
            </div>

            <div className="rounded-2xl bg-white p-5 ring-1 ring-[#153D2B]/10 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#286B45]">
                Visual Characteristics &amp; Culinary Applications
              </p>
              <p className="text-sm text-[#202820]/80">{product.visualAccent}</p>
              <div className="flex flex-wrap gap-2">
                {product.culinaryPairings.map((pairing) => (
                  <span
                    key={pairing}
                    className="rounded-full bg-[#F1F8F0] px-3 py-1 text-xs font-medium text-[#153D2B]"
                  >
                    {pairing}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#202820]/65">
                Choose Pack Format
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPackSize('100g')}
                  className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                    packSize === '100g'
                      ? 'border-[#153D2B] bg-white ring-2 ring-[#DDF2E3]'
                      : 'border-[#153D2B]/15 bg-white/60'
                  }`}
                >
                  <span className="block text-xs text-[#202820]/70">100g Punnet</span>
                  <span className="mt-1 block text-xl font-bold text-[#153D2B]">
                    {formatINR(product.punnet100gPrice)}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setPackSize('250g')}
                  className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                    packSize === '250g'
                      ? 'border-[#153D2B] bg-white ring-2 ring-[#DDF2E3]'
                      : 'border-[#153D2B]/15 bg-white/60'
                  }`}
                >
                  <span className="block text-xs text-[#202820]/70">Bulk 250g</span>
                  <span className="mt-1 block text-xl font-bold text-[#153D2B]">
                    {formatINR(product.bulk250gPrice)}
                  </span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="inline-flex items-center gap-3 rounded-full border border-[#153D2B]/20 bg-white px-4 py-2.5">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="text-[#153D2B] cursor-pointer"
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
                  className="text-[#153D2B] cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#153D2B] py-3.5 px-6 text-sm font-semibold text-white hover:bg-[#286B45] transition-colors cursor-pointer"
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4 text-[#DDF2E3]" />
                    Added to Inquiry Cart
                  </>
                ) : (
                  <>Add to Inquiry — {formatINR(unitPrice * quantity)}</>
                )}
              </button>
            </div>

            <p className="inline-flex items-center gap-2 text-xs text-[#202820]/70">
              <ThermometerSnowflake className="h-4 w-4 text-[#286B45]" />
              Harvest to order • Delivered within {BUSINESS_INFO.harvestToDispatchHours} hours of harvest •{' '}
              {BUSINESS_INFO.chilledShelfLifeDays} chilled shelf life
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};
