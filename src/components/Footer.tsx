import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS_INFO } from '../data/businessInfo';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#153D2B] text-[#FAF8F1] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="light" />
            <p className="text-sm text-[#DDF2E3]/85 leading-relaxed max-w-sm">
              Cultivated in a hygienic, controlled environment using non-GMO seeds and
              purified RO water. Fresh farm-to-kitchen microgreens for Bangalore’s
              HoReCa kitchens.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs text-[#DDF2E3]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#68A86B]" />
              <span>FSSAI Reg. No.: {BUSINESS_INFO.fssaiRegNo}</span>
            </div>

            {/* Social Links (configure URLs in src/data/businessInfo.ts) */}
            <div className="flex items-center gap-3 pt-1">
              {BUSINESS_INFO.socialLinks.instagram ? (
                <a
                  href={BUSINESS_INFO.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Shivayana Greens on Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#DDF2E3] hover:bg-[#68A86B] hover:text-[#153D2B] transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
              ) : (
                <span
                  role="img"
                  aria-label="Instagram (link coming soon)"
                  title="Instagram — add URL in src/data/businessInfo.ts"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#DDF2E3]/80"
                >
                  <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </span>
              )}

              {BUSINESS_INFO.socialLinks.facebook ? (
                <a
                  href={BUSINESS_INFO.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Shivayana Greens on Facebook"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#DDF2E3] hover:bg-[#68A86B] hover:text-[#153D2B] transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
              ) : (
                <span
                  role="img"
                  aria-label="Facebook (link coming soon)"
                  title="Facebook — add URL in src/data/businessInfo.ts"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#DDF2E3]/80"
                >
                  <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </span>
              )}
            </div>
          </div>

          {/* Product Navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#DDF2E3]">
              Product Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F1]/80">
              <li>
                <a href="/#our-greens" className="hover:text-white transition-colors">
                  All 11 Microgreen Varieties
                </a>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">
                  Full Product Catalog
                </Link>
              </li>
              <li>
                <a href="/#wholesale-pricing" className="hover:text-white transition-colors">
                  HoReCa Wholesale Rate Card
                </a>
              </li>
              <li>
                <a href="/#process" className="hover:text-white transition-colors">
                  Our Growing Process
                </a>
              </li>
            </ul>
          </div>

          {/* Chef & Wholesale Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#DDF2E3]">
              For Kitchens
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F1]/80">
              <li>
                <a href="/#for-chefs" className="hover:text-white transition-colors">
                  For Chefs &amp; Restaurants
                </a>
              </li>
              <li>
                <a href="/#bespoke" className="hover:text-white transition-colors">
                  Bespoke Cultivation
                </a>
              </li>
              <li>
                <Link
                  to="/wholesale-inquiry"
                  className="hover:text-white transition-colors"
                >
                  Request Wholesale Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#DDF2E3]">
              Wholesale Desk
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#FAF8F1]/85">
              <li>
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#68A86B] shrink-0" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#68A86B] shrink-0" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#68A86B] shrink-0" />
                <span>Service Area: {BUSINESS_INFO.serviceArea}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#DDF2E3]/70">
          <p>
            © {CURRENT_YEAR} {BUSINESS_INFO.brandName}. All rights reserved.
          </p>
          <p>
            {BUSINESS_INFO.documentTitle} • Effective: {BUSINESS_INFO.effectiveDate}
          </p>
        </div>
      </div>
    </footer>
  );
};
