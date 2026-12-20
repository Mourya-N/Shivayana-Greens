import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  CheckCircle2,
  Clock,
  Package,
} from 'lucide-react';
import { QUALITY_STANDARDS, PACKAGING_FORMATS } from '../data/businessInfo';

const QUALITY_ICONS = [ShieldCheck, CheckCircle2, Clock];

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-[#F1F8F0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Quality & Cultivation Standards */}
        <div>
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#286B45]">
              Quality &amp; Cultivation Standards
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#153D2B]">
              Uniform Standards From Seed to Dispatch
            </h2>
            <p className="mt-4 text-base text-[#202820]/80">
              Every batch at Shivāyana Greens follows a structured, quality-first process
              to maintain uniform standards from seed to dispatch:
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {QUALITY_STANDARDS.map((item, idx) => {
              const Icon = QUALITY_ICONS[idx % QUALITY_ICONS.length];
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

        {/* Packaging & Formats */}
        <div className="rounded-3xl bg-white p-8 sm:p-12 shadow-xs ring-1 ring-[#153D2B]/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#286B45]">
                <Package className="h-4 w-4" />
                Packaging &amp; Formats
              </span>
              <h3 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#153D2B]">
                Standardized Pack Sizes
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#202820]/80 leading-relaxed">
                Designed for freshness, convenience, and retail shelf appeal, our
                microgreens are available in two standardized pack sizes:
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {PACKAGING_FORMATS.map((pack) => (
                <div
                  key={pack.id}
                  className="rounded-2xl bg-[#FAF8F1] p-6 ring-1 ring-[#153D2B]/10"
                >
                  <span className="inline-block rounded-full bg-[#DDF2E3] px-3.5 py-1 text-xs font-bold text-[#153D2B]">
                    {pack.size}
                  </span>
                  <p className="mt-3.5 text-sm text-[#202820]/85 leading-relaxed">
                    {pack.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
