import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, ArrowRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Home', target: '/#hero', sectionId: 'hero' },
  { label: 'Our Greens', target: '/#our-greens', sectionId: 'our-greens' },
  { label: 'For Chefs', target: '/#for-chefs', sectionId: 'for-chefs' },
  { label: 'Bespoke', target: '/#bespoke', sectionId: 'bespoke' },
  { label: 'Process', target: '/#process', sectionId: 'process' },
  { label: 'Contact', target: '/#contact', sectionId: 'contact' },
  { label: 'Wholesale Quote', target: '/wholesale-inquiry', sectionId: '' },
];

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    if (!sectionId) return; // regular route link like /wholesale-inquiry

    e.preventDefault();
    const wasMobileOpen = mobileOpen;
    setMobileOpen(false);

    const scrollToTarget = () => {
      const el = document.getElementById(sectionId);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    };

    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(scrollToTarget, 280);
    } else if (wasMobileOpen) {
      window.setTimeout(scrollToTarget, 280);
    } else {
      scrollToTarget();
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF8F1]/95 backdrop-blur-md shadow-sm border-b border-[#153D2B]/10 py-2.5'
          : 'bg-[#FAF8F1]/85 backdrop-blur-sm border-b border-[#153D2B]/5 py-3.5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          aria-label="Shivayana Greens Home"
          className="shrink-0"
        >
          <BrandLogo variant="dark" />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-4 2xl:gap-5 text-[13px] font-medium text-[#202820] whitespace-nowrap"
        >
          {NAV_LINKS.map((link) =>
            link.sectionId ? (
              <a
                key={link.label}
                href={link.target}
                onClick={(e) => handleNavClick(e, link.sectionId)}
                className="relative py-1 text-[#202820]/85 hover:text-[#153D2B] transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#286B45] after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                to={link.target}
                className="relative py-1 text-[#202820]/85 hover:text-[#153D2B] transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#286B45] after:transition-all hover:after:w-full"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open Wholesale Inquiry Cart (${cartCount} items)`}
            className="relative inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#153D2B]/15 bg-white px-3 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#153D2B] shadow-xs hover:bg-[#F1F8F0] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ShoppingBag className="h-4 w-4 text-[#286B45]" />
            <span className="hidden sm:inline">Inquiry Cart</span>
            {cartCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#153D2B] px-1.5 text-[11px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>

          <a
            href="/#our-greens"
            onClick={(e) => handleNavClick(e, 'our-greens')}
            className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-[#153D2B] px-4.5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#286B45] transition-colors whitespace-nowrap"
          >
            Explore Our Greens
            <ArrowRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="xl:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#153D2B]/15 bg-white text-[#153D2B] hover:bg-[#F1F8F0] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Animated Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="xl:hidden overflow-hidden border-t border-[#153D2B]/10 bg-[#FAF8F1]"
          >
            <div className="mx-auto max-w-7xl px-4 py-5 flex flex-col gap-2">
              {NAV_LINKS.map((link) =>
                link.sectionId ? (
                  <a
                    key={link.label}
                    href={link.target}
                    onClick={(e) => handleNavClick(e, link.sectionId)}
                    className="rounded-xl px-4 py-2.5 text-sm font-medium text-[#202820] hover:bg-[#F1F8F0] hover:text-[#153D2B] transition-colors"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.label}
                    to={link.target}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-3 text-sm font-medium text-[#202820] hover:bg-[#F1F8F0] hover:text-[#153D2B] transition-colors"
                  >
                    {link.label}
                  </Link>
                )
              )}
              <div className="pt-2 border-t border-[#153D2B]/10">
                <a
                  href="/#our-greens"
                  onClick={(e) => handleNavClick(e, 'our-greens')}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#153D2B] px-5 py-3 text-sm font-semibold text-white"
                >
                  Explore Our Greens
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
