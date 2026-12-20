import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf, ShieldCheck, Truck } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] pt-24 pb-14 sm:pt-28 sm:pb-20 flex items-center overflow-hidden bg-[#153D2B]"
    >
      {/* Full-bleed background photography */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-microgreens.webp"
          alt="Freshly cultivated microgreens with morning sunlight and water droplets at Shivayana Greens Bangalore"
          width={1344}
          height={756}
          loading="eager"
          decoding="sync"
          className="h-full w-full object-cover object-center scale-105 opacity-75"
          fetchPriority="high"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#153D2B]/95 via-[#153D2B]/80 to-[#153D2B]/40"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#153D2B]/90 via-transparent to-[#153D2B]/30"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl lg:max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#DDF2E3]/30 bg-[#153D2B]/60 backdrop-blur-md px-4 py-1.5 text-xs font-semibold tracking-[0.18em] uppercase text-[#DDF2E3]"
          >
            <Leaf className="h-3.5 w-3.5 text-[#68A86B]" />
            <span>Farm-to-Kitchen Microgreens | Bangalore</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-5 sm:mt-6 font-display text-[2.2rem] sm:text-6xl lg:text-7xl font-semibold tracking-tight text-white leading-[1.08] sm:leading-[1.05]"
          >
            Freshness, Grown for Your Kitchen.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-base sm:text-lg lg:text-xl text-[#FAF8F1]/90 leading-relaxed max-w-2xl font-normal"
          >
            Naturally cultivated microgreens, harvested for freshness and crafted to elevate
            every plate. From everyday menus to extraordinary culinary experiences,
            Shivayana Greens brings farm-fresh flavor straight to your kitchen.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4"
          >
            <button
              type="button"
              onClick={() => scrollToSection('our-greens')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#DDF2E3] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#153D2B] shadow-lg hover:bg-white transition-colors cursor-pointer"
            >
              Explore Our Greens
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 backdrop-blur-sm px-7 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              Partner With Us
            </button>
          </motion.div>

          {/* Subtle factual trust strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-12 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-xs sm:text-sm text-[#DDF2E3]/90"
          >
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 text-[#68A86B] shrink-0" />
              <span>Non-GMO Seeds &amp; Purified RO Water</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Leaf className="h-4 w-4 text-[#68A86B] shrink-0" />
              <span>Harvest to Order • Delivered Within 12 Hours of Harvest</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Truck className="h-4 w-4 text-[#68A86B] shrink-0" />
              <span>Chilled Cold-Chain Delivery</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
