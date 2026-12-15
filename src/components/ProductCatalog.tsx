import React, { useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import {
  PRODUCTS,
  FLAVOR_CATEGORIES,
  type FlavorCategory,
  type MicrogreenProduct,
} from '../data/products';
import { type PackSize } from '../utils/pricing';
import { ProductCard } from './ProductCard';

interface ProductCatalogProps {
  onViewDetails: (product: MicrogreenProduct) => void;
  onAddToInquiry: (product: MicrogreenProduct, packSize: PackSize, qty: number) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  onViewDetails,
  onAddToInquiry,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FlavorCategory>('All');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.flavorProfile.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <section id="our-greens" className="py-20 sm:py-28 bg-[#FAF8F1]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#286B45]">
              Our Greens Catalog
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#153D2B]">
              Eleven Culinary Varieties, Grown to Order
            </h2>
            <p className="mt-3 text-base text-[#202820]/80">
              Available in breathable 100g food-grade clamshell punnets and 250g bulk
              packs for restaurants, cafes, hotels, and catering kitchens.
            </p>
          </div>

          {/* Search input */}
          <div className="relative w-full lg:w-80">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#286B45]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search microgreens or flavor..."
              aria-label="Search microgreens by name or flavor"
              className="w-full rounded-full border border-[#153D2B]/15 bg-white py-3 pl-11 pr-10 text-sm text-[#202820] placeholder:text-[#202820]/45 shadow-xs focus:border-[#286B45] focus:outline-none focus:ring-2 focus:ring-[#DDF2E3]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#202820]/50 hover:text-[#153D2B] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter microgreens by flavor profile"
        >
          {FLAVOR_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-[#153D2B] text-white shadow-sm'
                    : 'bg-white text-[#202820]/80 border border-[#153D2B]/15 hover:bg-[#F1F8F0] hover:text-[#153D2B]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={onViewDetails}
                onAddToInquiry={onAddToInquiry}
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-3xl bg-white p-12 text-center ring-1 ring-[#153D2B]/10">
            <p className="font-display text-2xl font-semibold text-[#153D2B]">
              No matching varieties found
            </p>
            <p className="mt-2 text-sm text-[#202820]/70">
              Looking for something rare or custom? Our Bespoke Cultivation Program can
              grow specialty cultivars to order.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-5 inline-flex items-center rounded-full bg-[#153D2B] px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
