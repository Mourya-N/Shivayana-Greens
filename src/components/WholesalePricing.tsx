import React from 'react';
import { Plus, ShieldCheck } from 'lucide-react';
import { PRODUCTS, type MicrogreenProduct } from '../data/products';
import { BUSINESS_INFO, COMMERCIAL_TERMS } from '../data/businessInfo';
import { type PackSize, formatINR } from '../utils/pricing';

interface WholesalePricingProps {
  onAddToInquiry: (product: MicrogreenProduct, packSize: PackSize, qty: number) => void;
}

export const WholesalePricing: React.FC<WholesalePricingProps> = ({
  onAddToInquiry,
}) => {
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
              {BUSINESS_INFO.effectiveDate}). Select 100g punnets or 250g bulk packs to
              build your kitchen’s wholesale inquiry.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-[#F1F8F0] px-4 py-2 text-xs font-semibold text-[#153D2B] ring-1 ring-[#153D2B]/10 self-start md:self-auto">
            <ShieldCheck className="h-4 w-4 text-[#286B45]" />
            <span>FSSAI Reg. No.: {BUSINESS_INFO.fssaiRegNo}</span>
          </div>
        </div>

        {/* Rate Card Table */}
        <div className="mt-10 overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-[#153D2B]/10">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#153D2B] text-white text-xs sm:text-sm">
                  <th scope="col" className="py-3.5 px-3 sm:py-4 sm:px-5 font-semibold">
                    Microgreen Variety
                  </th>
                  <th scope="col" className="py-3.5 px-3 sm:py-4 sm:px-5 font-semibold hidden md:table-cell">
                    Flavor &amp; Culinary Profile
                  </th>
                  <th scope="col" className="py-3.5 px-2.5 sm:py-4 sm:px-5 font-semibold text-right whitespace-nowrap">
                    100g (₹)
                  </th>
                  <th scope="col" className="py-3.5 px-2.5 sm:py-4 sm:px-5 font-semibold text-right whitespace-nowrap">
                    250g (₹)
                  </th>
                  <th scope="col" className="py-3.5 px-3 sm:py-4 sm:px-5 font-semibold text-right">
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
                    <td className="py-3.5 px-3 sm:py-4 sm:px-5">
                      <p className="font-semibold text-[#153D2B]">{product.name}</p>
                      <p className="mt-1 text-xs text-[#202820]/70 md:hidden">
                        {product.flavorProfile}
                      </p>
                    </td>
                    <td className="py-4 px-5 text-[#202820]/80 hidden md:table-cell max-w-md">
                      {product.flavorProfile}
                    </td>
                    <td className="py-3.5 px-2.5 sm:py-4 sm:px-5 text-right font-semibold text-[#153D2B] whitespace-nowrap">
                      {formatINR(product.punnet100gPrice)}
                    </td>
                    <td className="py-3.5 px-2.5 sm:py-4 sm:px-5 text-right font-semibold text-[#153D2B] whitespace-nowrap">
                      {formatINR(product.bulk250gPrice)}
                    </td>
                    <td className="py-3.5 px-3 sm:py-4 sm:px-5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onAddToInquiry(product, '250g', 1)}
                        className="inline-flex min-h-[38px] items-center gap-1 rounded-full bg-[#DDF2E3] px-3 sm:px-3.5 py-1.5 text-xs font-semibold text-[#153D2B] hover:bg-[#153D2B] hover:text-white transition-colors cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Add 250g</span>
                        <span className="sm:hidden">Add</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Commercial & Ordering Terms Grid */}
        <div className="mt-14">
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
    </section>
  );
};
