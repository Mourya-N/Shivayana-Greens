import React from 'react';
import { motion } from 'framer-motion';
import { Sprout, Wind, Sparkles } from 'lucide-react';
import { GROWING_PRINCIPLES } from '../data/businessInfo';

const PRINCIPLE_ICONS = [Sprout, Wind, Sparkles];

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
                Small-Batch Harvest
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#153D2B] leading-snug">
                Grown in small, intentional batches and cut to order for peak vitality.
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
              About Us
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#153D2B] leading-[1.1]">
              Small Greens. Extraordinary Flavors.
            </h2>

            <div className="mt-6 space-y-4 text-base sm:text-lg text-[#202820]/85 leading-relaxed">
              <p>
                At Shivayana Greens, we grow nutrient-dense microgreens harvested at
                peak vitality—bringing crisp texture, concentrated flavor, and everyday
                wellness from our trays to your table.
              </p>
              <p>
                Microgreens are young, tender seedlings packed with natural color and
                aroma. Because freshness fades fast after harvest, we grow in small,
                intentional batches and cut to order rather than letting greens sit in
                cold-chain transit for days. Whether you are plating a signature dish,
                blending a morning bowl, or adding a bright finish to home-cooked meals,
                a handful goes a long way.
              </p>
            </div>

            <div className="mt-8 pt-7 border-t border-[#153D2B]/10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#286B45]">
                What guides how we grow
              </p>
              <div className="mt-4 space-y-3.5">
                {GROWING_PRINCIPLES.map((item, idx) => {
                  const Icon = PRINCIPLE_ICONS[idx % PRINCIPLE_ICONS.length];
                  return (
                    <div key={item.id} className="flex items-start gap-3">
                      <div className="rounded-xl bg-[#DDF2E3] p-2.5 text-[#153D2B] shrink-0">
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#153D2B]">
                          {item.title}
                        </p>
                        <p className="text-xs sm:text-sm text-[#202820]/75 mt-0.5 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
