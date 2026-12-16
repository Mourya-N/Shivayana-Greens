import React from 'react';
import { motion } from 'framer-motion';
import { Droplets, Sprout, ThermometerSnowflake } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';

export const BrandStory: React.FC = () => {
  return (
    <section
      id="story"
      className="py-20 sm:py-28 bg-[#FAF8F1] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Photo */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-xl ring-1 ring-[#153D2B]/10 bg-[#F1F8F0]">
              <img
                src="/images/brand-story-harvest.webp"
                alt="Careful harvesting of fresh microgreens into breathable clamshell punnets in a hygienic controlled environment"
                width={1152}
                height={864}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>

            {/* Subtle floating botanical card */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-right-6 rounded-2xl bg-white p-5 shadow-lg ring-1 ring-[#153D2B]/10 max-w-xs">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#286B45]">
                Cultivation Standard
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#153D2B] leading-snug">
                Hygienic controlled-environment growing for Bangalore’s finest kitchens.
              </p>
            </div>
          </motion.div>

          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#286B45]">
              Our Philosophy
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#153D2B] leading-[1.1]">
              Small Greens. Extraordinary Flavors.
            </h2>

            <div className="mt-6 space-y-4 text-base sm:text-lg text-[#202820]/85 leading-relaxed">
              <p>
                At Shivayana Greens, we cultivate fresh microgreens in a hygienic,
                controlled environment using non-GMO seeds and purified RO water. Our
                greens are carefully harvested, thoughtfully packed, and delivered
                through chilled cold-chain transportation to preserve their freshness and
                crispness.
              </p>
              <p>
                We work with chefs and professional kitchens to provide fresh culinary
                greens that bring flavor, texture, color, and creativity to every dish.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-[#153D2B]/10">
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-[#DDF2E3] p-2.5 text-[#153D2B]">
                  <Sprout className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#153D2B]">Non-GMO Seeds</p>
                  <p className="text-xs text-[#202820]/70 mt-0.5">
                    Selected culinary cultivars
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-[#DDF2E3] p-2.5 text-[#153D2B]">
                  <Droplets className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#153D2B]">Purified RO Water</p>
                  <p className="text-xs text-[#202820]/70 mt-0.5">
                    Clean, controlled growing
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-[#DDF2E3] p-2.5 text-[#153D2B]">
                  <ThermometerSnowflake className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#153D2B]">
                    {BUSINESS_INFO.chilledShelfLifeDays}
                  </p>
                  <p className="text-xs text-[#202820]/70 mt-0.5">
                    Chilled shelf life
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
