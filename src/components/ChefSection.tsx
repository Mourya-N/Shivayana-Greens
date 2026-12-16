import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, UtensilsCrossed } from 'lucide-react';

interface ChefSectionProps {
  onRequestBespoke: () => void;
}

const CULINARY_APPLICATIONS = [
  'Fine dining plating',
  'Gourmet salads',
  'Restaurant sandwiches',
  'Sushi and fusion dishes',
  'Modern Indian cuisine',
  'Chef-inspired culinary presentation',
];

export const ChefSection: React.FC<ChefSectionProps> = ({ onRequestBespoke }) => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="for-chefs" className="py-20 sm:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#286B45]">
              <UtensilsCrossed className="h-3.5 w-3.5" />
              For Chefs &amp; Restaurants
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#153D2B] leading-[1.08]">
              Your Kitchen Deserves Greens That Inspire.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#202820]/80 leading-relaxed">
              From gourmet garnishes to vibrant salads, our microgreens bring fresh
              flavor, color, and texture to every culinary creation.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CULINARY_APPLICATIONS.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl bg-[#F1F8F0] px-3.5 py-2.5 text-sm font-medium text-[#153D2B]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#286B45] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={() => scrollTo('our-greens')}
                className="inline-flex items-center gap-2 rounded-full bg-[#153D2B] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#286B45] transition-colors cursor-pointer"
              >
                Build Your Wholesale Order
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onRequestBespoke}
                className="inline-flex items-center gap-2 rounded-full border border-[#153D2B]/20 bg-[#FAF8F1] px-6 py-3.5 text-sm font-semibold text-[#153D2B] hover:bg-[#DDF2E3] transition-colors cursor-pointer"
              >
                Request Custom Cultivation
              </button>
            </div>
          </motion.div>

          {/* Right Editorial Photo Collage */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            <div className="rounded-3xl overflow-hidden shadow-lg ring-1 ring-[#153D2B]/10 sm:translate-y-4">
              <img
                src="/images/chef-plating.webp"
                alt="Chef plating fine dining dish with precision tweezers and fresh purple radish microgreens"
                width={1152}
                height={864}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/3] sm:aspect-[3/4] object-cover"
              />
            </div>
            <div className="rounded-3xl overflow-hidden shadow-lg ring-1 ring-[#153D2B]/10 sm:-translate-y-4">
              <img
                src="/images/culinary-showcase.webp"
                alt="Overhead showcase of sushi, sourdough tartine, modern Indian starter, and gourmet salad garnished with microgreens"
                width={1152}
                height={864}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/3] sm:aspect-[3/4] object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
