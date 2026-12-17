import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  MessageCircle,
  ArrowRight,
  Info,
} from 'lucide-react';
import { type CartItem, type OrderPricingSummary, type PackSize, formatINR } from '../utils/pricing';
import { buildWhatsAppOrderUrl } from '../utils/whatsapp';
import {
  createOrderRecord,
  saveOrderRecord,
  submitOrderToGoogleSheet,
} from '../utils/spreadsheet';

interface InquiryCartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  pricing: OrderPricingSummary;
  onUpdateQuantity: (productId: string, packSize: PackSize, qty: number) => void;
  onRemoveItem: (productId: string, packSize: PackSize) => void;
  onClearCart: () => void;
}

export const InquiryCart: React.FC<InquiryCartProps> = ({
  isOpen,
  onClose,
  items,
  pricing,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      closeBtnRef.current?.focus();
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const whatsappUrl = buildWhatsAppOrderUrl(items, pricing);

  const handleDirectWhatsAppClick = () => {
    if (items.length === 0) return;
    const weightLabel =
      pricing.totalGrams >= 1000
        ? `${(pricing.totalGrams / 1000).toFixed(2)} kg`
        : `${pricing.totalGrams} g`;

    const record = createOrderRecord(
      {
        fullName: 'Direct WhatsApp Cart',
        businessName: 'WhatsApp Cart Inquiry',
        businessType: 'Cart Quick Order',
        phone: '',
        email: '',
        requiredProducts: '',
        requiredQuantity: weightLabel,
        deliveryFrequency: pricing.meetsStandardMoq ? 'Standard Order' : 'Trial Order',
        interestedInBespoke: false,
        additionalRequirements: 'Dispatched directly from Inquiry Cart via WhatsApp',
      },
      items,
      pricing
    );
    saveOrderRecord(record);
    void submitOrderToGoogleSheet(record);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Wholesale Inquiry Cart"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#153D2B]/55 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF8F1] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#153D2B]/10 bg-white px-6 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#286B45]" />
                <h2 className="font-display text-2xl font-semibold text-[#153D2B]">
                  Wholesale Inquiry Cart
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close inquiry cart"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#202820]/70 hover:bg-[#F1F8F0] hover:text-[#153D2B] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {items.length === 0 ? (
                <div className="py-16 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#DDF2E3] text-[#153D2B]">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <p className="mt-4 font-display text-2xl font-semibold text-[#153D2B]">
                    Your inquiry cart is empty
                  </p>
                  <p className="mt-2 text-sm text-[#202820]/70 max-w-xs mx-auto">
                    Add 100g punnets or 250g bulk packs from our catalog to calculate
                    volume benefits and send your wholesale inquiry.
                  </p>
                </div>
              ) : (
                <>
                  {/* MOQ & Volume Benefit Notice */}
                  <div className="rounded-2xl bg-[#F1F8F0] p-4 text-xs text-[#153D2B] ring-1 ring-[#153D2B]/10 space-y-1.5">
                    <div className="flex items-start gap-2">
                      <Info className="h-4 w-4 text-[#286B45] shrink-0 mt-0.5" />
                      <div>
                        {pricing.meetsStandardMoq ? (
                          <p className="font-semibold">
                            Standard 500g MOQ met ({pricing.totalGrams}g selected).
                          </p>
                        ) : (
                          <p>
                            <span className="font-semibold">
                              {pricing.totalGrams}g selected.
                            </span>{' '}
                            Standard MOQ is 500g per delivery (lower-quantity trial
                            orders are welcome for kitchen testing).
                          </p>
                        )}
                        {pricing.totalGrams <= 1000 && (
                          <p className="text-[#286B45] mt-1">
                            {pricing.totalGrams === 1000
                              ? 'Exceed 1 kg (add at least 100g) for 5% volume discount.'
                              : `Add ${pricing.gramsToTier1}g+ more to exceed 1 kg for 5% volume discount.`}
                          </p>
                        )}
                        {pricing.totalGrams > 1000 && pricing.totalGrams <= 3000 && (
                          <p className="text-[#286B45] mt-1">
                            5% volume discount applied!{' '}
                            {pricing.totalGrams === 3000
                              ? 'Exceed 3 kg (add at least 100g) for 10% off + complimentary delivery.'
                              : `Add ${pricing.gramsToTier2}g+ more to exceed 3 kg for 10% off + complimentary delivery.`}
                          </p>
                        )}
                        {pricing.totalGrams > 3000 && (
                          <p className="text-[#286B45] font-semibold mt-1">
                            10% volume discount + Complimentary Delivery unlocked!
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {items.map((item) => (
                    <div
                      key={`${item.productId}-${item.packSize}`}
                      className="flex gap-4 rounded-2xl bg-white p-3.5 ring-1 ring-[#153D2B]/10"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-18 w-18 rounded-xl object-cover shrink-0 bg-[#F1F8F0]"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="text-sm font-bold text-[#153D2B] truncate">
                              {item.name}
                            </h3>
                            <p className="text-xs text-[#202820]/65">
                              {item.packSize} pack • {formatINR(item.unitPrice)} each
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.productId, item.packSize)}
                            aria-label={`Remove ${item.name} ${item.packSize}`}
                            className="text-[#202820]/40 hover:text-red-700 p-1 cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center gap-1 rounded-full border border-[#153D2B]/15 px-1.5 py-0.5">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(
                                  item.productId,
                                  item.packSize,
                                  item.quantity - 1
                                )
                              }
                              aria-label={`Decrease ${item.name} quantity`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#153D2B] hover:bg-[#F1F8F0] cursor-pointer"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-6 text-center text-xs font-bold text-[#153D2B]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(
                                  item.productId,
                                  item.packSize,
                                  item.quantity + 1
                                )
                              }
                              aria-label={`Increase ${item.name} quantity`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#153D2B] hover:bg-[#F1F8F0] cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <span className="text-sm font-bold text-[#153D2B]">
                            {formatINR(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={onClearCart}
                    className="text-xs font-medium text-[#202820]/60 hover:text-[#153D2B] underline cursor-pointer"
                  >
                    Clear inquiry list
                  </button>
                </>
              )}
            </div>

            {/* Footer Summary */}
            {items.length > 0 && (
              <div className="border-t border-[#153D2B]/10 bg-white px-6 py-5 space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#202820]/75">
                    <span>Total Weight</span>
                    <span>
                      {pricing.totalGrams >= 1000
                        ? `${(pricing.totalGrams / 1000).toFixed(2)} kg`
                        : `${pricing.totalGrams} g`}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#202820]/75">
                    <span>Estimated Subtotal</span>
                    <span>{formatINR(pricing.subtotal)}</span>
                  </div>
                  {pricing.discountPercent > 0 && (
                    <div className="flex justify-between text-[#286B45] font-medium">
                      <span>Volume Benefit ({pricing.discountPercent}% off)</span>
                      <span>-{formatINR(pricing.discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-bold text-[#153D2B] pt-2 border-t border-[#153D2B]/10">
                    <span>Estimated Order Total</span>
                    <span>{formatINR(pricing.estimatedTotal)}</span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleDirectWhatsAppClick}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#153D2B] py-3 px-5 text-sm font-semibold text-white hover:bg-[#286B45] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send Order via WhatsApp
                  </a>
                  <Link
                    to="/wholesale-inquiry"
                    onClick={onClose}
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-[#153D2B]/20 bg-[#F1F8F0] py-3 px-5 text-sm font-semibold text-[#153D2B] hover:bg-[#DDF2E3] transition-colors"
                  >
                    Complete Inquiry Form
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
