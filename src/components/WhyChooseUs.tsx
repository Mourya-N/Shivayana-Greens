import React from 'react';
import { motion } from 'framer-motion';
import {
  Sprout,
  Clock,
  PackageCheck,
  ThermometerSnowflake,
  ChefHat,
  SlidersHorizontal,
} from 'lucide-react';
import { ADVANTAGES } from '../data/businessInfo';

const ICONS = [
  Sprout,
  Clock,
  PackageCheck,
  ThermometerSnowflake,
  ChefHat,
  SlidersHorizontal,
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-[#F1F8F0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#286B45]">
            Why Shivayana Greens?
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#153D2B]">
            Freshness You Can Taste. Quality You Can Trust.
          </h2>
          <p className="mt-4 text-base text-[#202820]/80">
            Designed around the reliability, food safety, and culinary standards of
            Bangalore’s cafes, restaurants, hotels, and commercial kitchens.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ADVANTAGES.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group rounded-2xl bg-white p-7 shadow-xs ring-1 ring-[#153D2B]/10 hover:shadow-md hover:ring-[#286B45]/25 transition-all"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#DDF2E3] text-[#153D2B] group-hover:bg-[#153D2B] group-hover:text-white transition-colors">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-[#153D2B]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#202820]/80">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
