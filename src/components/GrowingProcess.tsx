import React from 'react';
import { motion } from 'framer-motion';
import { GROWING_PROCESS_STEPS } from '../data/businessInfo';

export const GrowingProcess: React.FC = () => {
  return (
    <section id="process" className="py-20 sm:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#286B45]">
            Farm-to-Kitchen Journey
          </span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#153D2B]">
            Our Growing Process
          </h2>
          <p className="mt-4 text-base text-[#202820]/80">
            Every tray follows a disciplined, hygienic farm-to-kitchen workflow designed
            to preserve crispness, color, and culinary vitality.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GROWING_PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.stepNumber}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="relative rounded-3xl bg-[#FAF8F1] p-7 ring-1 ring-[#153D2B]/10"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-4xl font-bold text-[#68A86B]">
                  {step.stepNumber}
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-[#286B45]" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-[#153D2B]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-[#202820]/80 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
