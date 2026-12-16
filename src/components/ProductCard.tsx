import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Plus, Check } from 'lucide-react';
import { type MicrogreenProduct } from '../data/products';
import { type PackSize, formatINR } from '../utils/pricing';

interface ProductCardProps {
  product: MicrogreenProduct;
  onViewDetails: (product: MicrogreenProduct) => void;
  onAddToInquiry: (product: MicrogreenProduct, packSize: PackSize, qty: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onViewDetails,
  onAddToInquiry,
}) => {
  const [selectedPack, setSelectedPack] = useState<PackSize>('100g');
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    onAddToInquiry(product, selectedPack, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4 }}
      className="group flex flex-col rounded-3xl bg-white shadow-xs ring-1 ring-[#153D2B]/10 overflow-hidden hover:shadow-xl hover:ring-[#286B45]/25 transition-all duration-300"
    >
      {/* Product Photo */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F1F8F0]">
        <img
          src={product.image}
          alt={`${product.name} microgreens — ${product.flavorProfile}`}
          width={800}
          height={600}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold text-[#153D2B] shadow-xs">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: product.stemColor }}
              aria-hidden="true"
            />
            {product.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl font-semibold text-[#153D2B] leading-snug">
          {product.name}
        </h3>

        <p className="mt-2 text-sm text-[#202820]/80 leading-relaxed line-clamp-2">
          {product.flavorProfile}
        </p>

        {/* Dual Pricing Display */}
        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setSelectedPack('100g')}
            className={`rounded-2xl border px-3 py-2.5 text-left transition-all cursor-pointer ${
              selectedPack === '100g'
                ? 'border-[#153D2B] bg-[#F1F8F0] ring-1 ring-[#153D2B]'
                : 'border-[#153D2B]/15 bg-[#FAF8F1]/60 hover:bg-[#F1F8F0]/60'
            }`}
          >
            <span className="block text-[11px] font-medium uppercase tracking-wider text-[#202820]/65">
              100g Punnet
            </span>
            <span className="mt-0.5 block text-base font-bold text-[#153D2B]">
              {formatINR(product.punnet100gPrice)}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setSelectedPack('250g')}
            className={`rounded-2xl border px-3 py-2.5 text-left transition-all cursor-pointer ${
              selectedPack === '250g'
                ? 'border-[#153D2B] bg-[#F1F8F0] ring-1 ring-[#153D2B]'
                : 'border-[#153D2B]/15 bg-[#FAF8F1]/60 hover:bg-[#F1F8F0]/60'
            }`}
          >
            <span className="block text-[11px] font-medium uppercase tracking-wider text-[#202820]/65">
              Bulk 250g
            </span>
            <span className="mt-0.5 block text-base font-bold text-[#153D2B]">
              {formatINR(product.bulk250gPrice)}
            </span>
          </button>
        </div>

        {/* Actions */}
        <div className="mt-5 pt-4 border-t border-[#153D2B]/10 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onViewDetails(product)}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#153D2B]/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#153D2B] hover:bg-[#F1F8F0] transition-colors cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5" />
            View Details
          </button>

          <button
            type="button"
            onClick={handleAdd}
            className="flex-1 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#153D2B] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#286B45] transition-colors cursor-pointer"
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#DDF2E3]" />
                Added ({selectedPack})
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                Add to Inquiry
              </>
            )}
          </button>
        </div>
      </div>
    </motion.article>
  );
};
