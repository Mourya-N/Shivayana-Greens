import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Layers, CalendarClock } from 'lucide-react';
import { BESPOKE_FEATURES } from '../data/businessInfo';

interface BespokeCultivationProps {
  onDiscussBespoke: () => void;
}

const FEATURE_ICONS = [Sparkles, Layers, CalendarClock];

export const BespokeCultivation: React.FC<BespokeCultivationProps> = ({
  onDiscussBespoke,
}) => {
  return (
    <section
      id="bespoke"
      className="py-20 sm:py-28 bg-[#F1F8F0] border-y border-[#153D2B]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Botanical / Nursery Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-xl ring-1 ring-[#153D2B]/10 bg-white">
              <img
                src="/images/bespoke-cultivation.webp"
                alt="Controlled-environment nursery trays cultivating specialty purple kohlrabi and magenta amaranthus microgreens"
                width={1152}
                height={864}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </motion.div>

          {/* Copy + 3 Program Features */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#8C7355]">
              Bespoke Cultivation Program
            </span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#153D2B] leading-[1.08]">
              Your Vision. Our Growing Expertise.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#202820]/85 leading-relaxed">
              Beyond our core catalog, Shivayana Greens offers customized cultivation
              for kitchens looking to create distinctive culinary experiences.
            </p>

            <div className="mt-8 space-y-4">
              {BESPOKE_FEATURES.map((feature, idx) => {
                const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
                return (
                  <div
                    key={feature.id}
                    className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-2xs ring-1 ring-[#153D2B]/10"
                  >
                    <div className="rounded-xl bg-[#DDF2E3] p-2.5 text-[#153D2B] shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#153D2B]">
                        {feature.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#202820]/80 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onDiscussBespoke}
                className="inline-flex items-center gap-2 rounded-full bg-[#153D2B] px-7 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#286B45] transition-colors cursor-pointer"
              >
                Discuss Your Custom Growing Needs
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
