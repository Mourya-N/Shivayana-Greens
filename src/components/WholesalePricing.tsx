import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ShieldCheck, TableProperties, X } from 'lucide-react';
import { PRODUCTS, type MicrogreenProduct } from '../data/products';
import { BUSINESS_INFO, COMMERCIAL_TERMS } from '../data/businessInfo';
import { type PackSize, formatINR } from '../utils/pricing';

interface WholesalePricingProps {
  onAddToInquiry: (product: MicrogreenProduct, packSize: PackSize, qty: number) => void;
}

export const WholesalePricing: React.FC<WholesalePricingProps> = ({
  onAddToInquiry,
}) => {
  const [isPriceListOpen, setIsPriceListOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isPriceListOpen) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsPriceListOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isPriceListOpen]);

  return (
    <section id="wholesale-pricing" className="py-20 sm:py-28 bg-[#FAF8F1]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#286B45]">
              {BUSINESS_INFO.documentTitle}
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#153D2B]">
              Wholesale Pricing &amp; Commercial Terms
            </h2>
            <p className="mt-3 text-base text-[#202820]/80">
              Transparent HoReCa pricing in Indian Rupees (Effective:{' '}
              {BUSINESS_INFO.effectiveDate}). Open the wholesale price list to view all
              100g punnet and 250g bulk rates.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setIsPriceListOpen(true)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#153D2B] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#286B45] transition-colors cursor-pointer"
            >
              <TableProperties className="h-4 w-4" />
              View Wholesale Price List
            </button>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F1F8F0] px-4 py-2 text-xs font-semibold text-[#153D2B] ring-1 ring-[#153D2B]/10">
              <ShieldCheck className="h-4 w-4 text-[#286B45]" />
              <span>FSSAI Reg. No.: {BUSINESS_INFO.fssaiRegNo}</span>
            </div>
          </div>
        </div>

        {/* Commercial & Ordering Terms Grid */}
        <div className="mt-10">
          <h3 className="font-display text-3xl font-semibold text-[#153D2B]">
            Commercial &amp; Ordering Terms
          </h3>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {COMMERCIAL_TERMS.map((term) => (
              <div
                key={term.id}
                className="rounded-2xl bg-white p-6 ring-1 ring-[#153D2B]/10 shadow-2xs"
              >
                <span className="inline-block rounded-full bg-[#F1F8F0] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#286B45]">
                  {term.highlight}
                </span>
                <h4 className="mt-3 text-base font-bold text-[#153D2B]">
                  {term.title}
                </h4>
                <p className="mt-1.5 text-sm text-[#202820]/80 leading-relaxed">
                  {term.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Wholesale Price List Modal */}
      <AnimatePresence>
        {isPriceListOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="wholesale-price-list-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPriceListOpen(false)}
              className="fixed inset-0 bg-[#153D2B]/65 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 flex w-full max-w-5xl max-h-[90vh] flex-col overflow-hidden rounded-3xl bg-[#FAF8F1] shadow-2xl ring-1 ring-black/10"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#153D2B]/10 bg-white px-5 py-4 sm:px-7">
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#286B45]">
                    {BUSINESS_INFO.documentTitle} • Effective: {BUSINESS_INFO.effectiveDate}
                  </span>
                  <h3
                    id="wholesale-price-list-title"
                    className="mt-0.5 font-display text-2xl sm:text-3xl font-semibold text-[#153D2B]"
                  >
                    Wholesale Price List
                  </h3>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setIsPriceListOpen(false)}
                  aria-label="Close wholesale price list"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F1F8F0] text-[#153D2B] hover:bg-[#DDF2E3] transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                {/* Mobile Card List (zero horizontal scroll) */}
                <div className="space-y-3 md:hidden">
                  {PRODUCTS.map((product) => (
                    <div
                      key={product.id}
                      className="rounded-2xl bg-white p-4 shadow-2xs ring-1 ring-[#153D2B]/10 space-y-3"
                    >
                      <div>
                        <h4 className="font-display text-xl font-semibold text-[#153D2B]">
                          {product.name}
                        </h4>
                        <p className="mt-1 text-xs text-[#202820]/75 leading-relaxed">
                          {product.flavorProfile}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            setIsPriceListOpen(false);
                            onAddToInquiry(product, '100g', 1);
                          }}
                          className="flex flex-col items-start rounded-xl border border-[#153D2B]/15 bg-[#FAF8F1] px-3 py-2 text-left active:bg-[#DDF2E3] cursor-pointer"
                        >
                          <span className="text-[10px] font-medium uppercase tracking-wider text-[#202820]/65">
                            100g Punnet
                          </span>
                          <span className="mt-0.5 text-sm font-bold text-[#153D2B]">
                            {formatINR(product.punnet100gPrice)}
                          </span>
                          <span className="mt-1 text-[11px] font-semibold text-[#286B45]">
                            + Add 100g
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setIsPriceListOpen(false);
                            onAddToInquiry(product, '250g', 1);
                          }}
                          className="flex flex-col items-start rounded-xl border border-[#153D2B]/20 bg-[#F1F8F0] px-3 py-2 text-left active:bg-[#DDF2E3] cursor-pointer"
                        >
                          <span className="text-[10px] font-medium uppercase tracking-wider text-[#202820]/65">
                            Bulk 250g
                          </span>
                          <span className="mt-0.5 text-sm font-bold text-[#153D2B]">
                            {formatINR(product.bulk250gPrice)}
                          </span>
                          <span className="mt-1 text-[11px] font-semibold text-[#153D2B]">
                            + Add 250g
                          </span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Desktop Table */}
                <div className="hidden md:block overflow-hidden rounded-2xl bg-white shadow-xs ring-1 ring-[#153D2B]/10">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#153D2B] text-white text-xs sm:text-sm">
                          <th scope="col" className="py-4 px-5 font-semibold">
                            Microgreen Variety
                          </th>
                          <th scope="col" className="py-4 px-5 font-semibold">
                            Flavor &amp; Culinary Profile
                          </th>
                          <th scope="col" className="py-4 px-5 font-semibold text-right whitespace-nowrap">
                            100g (₹)
                          </th>
                          <th scope="col" className="py-4 px-5 font-semibold text-right whitespace-nowrap">
                            250g (₹)
                          </th>
                          <th scope="col" className="py-4 px-5 font-semibold text-right">
                            Inquiry
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#153D2B]/10 text-sm">
                        {PRODUCTS.map((product, idx) => (
                          <tr
                            key={product.id}
                            className={
                              idx % 2 === 1
                                ? 'bg-[#F1F8F0]/55 hover:bg-[#DDF2E3]/40 transition-colors'
                                : 'bg-white hover:bg-[#DDF2E3]/30 transition-colors'
                            }
                          >
                            <td className="py-4 px-5">
                              <p className="font-semibold text-[#153D2B]">{product.name}</p>
                            </td>
                            <td className="py-4 px-5 text-[#202820]/80 max-w-md">
                              {product.flavorProfile}
                            </td>
                            <td className="py-4 px-5 text-right font-semibold text-[#153D2B] whitespace-nowrap">
                              {formatINR(product.punnet100gPrice)}
                            </td>
                            <td className="py-4 px-5 text-right font-semibold text-[#153D2B] whitespace-nowrap">
                              {formatINR(product.bulk250gPrice)}
                            </td>
                            <td className="py-4 px-5 text-right whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => {
                                  setIsPriceListOpen(false);
                                  onAddToInquiry(product, '250g', 1);
                                }}
                                className="inline-flex min-h-[38px] items-center gap-1 rounded-full bg-[#DDF2E3] px-3.5 py-1.5 text-xs font-semibold text-[#153D2B] hover:bg-[#153D2B] hover:text-white transition-colors cursor-pointer"
                              >
                                <Plus className="h-3.5 w-3.5" />
                                Add 250g
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
