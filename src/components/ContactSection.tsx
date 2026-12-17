import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  FileSpreadsheet,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { type CartItem, type OrderPricingSummary, formatINR } from '../utils/pricing';
import {
  type InquiryFormData,
  buildWhatsAppOrderUrl,
  buildGeneralWhatsAppUrl,
  buildMailtoUrl,
} from '../utils/whatsapp';
import { validateInquiryForm, type FormErrors } from '../utils/validation';
import {
  createOrderRecord,
  saveOrderRecord,
  getRecordedOrders,
  downloadOrdersCsv,
  submitOrderToGoogleSheet,
  type OrderRecord,
} from '../utils/spreadsheet';

interface ContactSectionProps {
  cartItems: CartItem[];
  cartPricing: OrderPricingSummary;
  preselectBespoke?: boolean;
}

const BUSINESS_TYPES = [
  'Fine Dining Restaurant',
  'Cafe / Bakery',
  'Hotel / Resort',
  'Commercial Kitchen / Cloud Kitchen',
  'Catering Business',
  'Gourmet Food Establishment',
];

const DELIVERY_FREQUENCIES = [
  'Trial Order (One-time)',
  'Weekly',
  'Twice Weekly',
  'Bi-Weekly',
  'Event / Banquet Custom Schedule',
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  cartItems,
  cartPricing,
  preselectBespoke = false,
}) => {
  const [form, setForm] = useState<InquiryFormData>({
    fullName: '',
    businessName: '',
    businessType: '',
    phone: '',
    email: '',
    requiredProducts: '',
    requiredQuantity: '',
    deliveryFrequency: '',
    interestedInBespoke: preselectBespoke,
    additionalRequirements: '',
  });

  const [bespokeOverride, setBespokeOverride] = useState<boolean | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [recordedCount, setRecordedCount] = useState<number>(
    () => getRecordedOrders().length
  );
  const [preparedInquiry, setPreparedInquiry] = useState<{
    whatsappUrl: string;
    mailtoUrl: string;
    record: OrderRecord;
    sheetStatus: 'sent' | 'not_configured' | 'failed';
  } | null>(null);

  const effectiveBespoke =
    bespokeOverride !== null ? bespokeOverride : preselectBespoke || form.interestedInBespoke;

  const cartProductsSummary =
    cartItems.length > 0
      ? cartItems.map((i) => `${i.name} (${i.packSize} × ${i.quantity})`).join(', ')
      : '';
  const cartWeightSummary =
    cartItems.length > 0
      ? cartPricing.totalGrams >= 1000
        ? `${(cartPricing.totalGrams / 1000).toFixed(2)} kg`
        : `${cartPricing.totalGrams} g`
      : '';

  const effectiveRequiredProducts = form.requiredProducts || cartProductsSummary;
  const effectiveRequiredQuantity = form.requiredQuantity || cartWeightSummary;

  const handleChange = (
    field: keyof InquiryFormData,
    value: string | boolean
  ) => {
    if (field === 'interestedInBespoke' && typeof value === 'boolean') {
      setBespokeOverride(value);
    }
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (preparedInquiry) {
      setPreparedInquiry(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const submissionData: InquiryFormData = {
      ...form,
      requiredProducts: effectiveRequiredProducts,
      requiredQuantity: effectiveRequiredQuantity,
      interestedInBespoke: effectiveBespoke,
    };

    const validationErrors = validateInquiryForm(submissionData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    const record = createOrderRecord(submissionData, cartItems, cartPricing);
    const updatedRecords = saveOrderRecord(record);
    setRecordedCount(updatedRecords.length);

    const sheetStatus = await submitOrderToGoogleSheet(record);

    const whatsappUrl = buildWhatsAppOrderUrl(cartItems, cartPricing, submissionData);
    const emailBody = [
      `Wholesale Quote Request — ${BUSINESS_INFO.brandName}`,
      `Reference: ${record.id}`,
      `Name: ${submissionData.fullName}`,
      `Business: ${submissionData.businessName} (${submissionData.businessType})`,
      `Phone: ${submissionData.phone}`,
      `Email: ${submissionData.email}`,
      `Required Products: ${submissionData.requiredProducts}`,
      `Required Quantity: ${submissionData.requiredQuantity}`,
      `Delivery Frequency: ${submissionData.deliveryFrequency}`,
      `Bespoke Cultivation Interest: ${submissionData.interestedInBespoke ? 'Yes' : 'No'}`,
      cartItems.length > 0
        ? `Cart Estimate: ${formatINR(cartPricing.estimatedTotal)} (${cartPricing.totalGrams}g)`
        : '',
      submissionData.additionalRequirements
        ? `Additional Notes: ${submissionData.additionalRequirements}`
        : '',
    ]
      .filter(Boolean)
      .join('\n');

    const mailtoUrl = buildMailtoUrl(
      `Wholesale Microgreens Inquiry — ${submissionData.businessName}`,
      emailBody
    );

    setPreparedInquiry({ whatsappUrl, mailtoUrl, record, sheetStatus });
    setIsSubmitting(false);
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-[#153D2B] text-[#FAF8F1]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Business Details */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#DDF2E3]">
              Partner With Us
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-white leading-[1.08]">
              Wholesale Inquiries &amp; Kitchen Partnerships
            </h2>
            <p className="text-base text-[#DDF2E3]/85 leading-relaxed">
              Reach out to discuss recurring kitchen supply, trial orders, or bespoke
              microgreen cultivation tailored to your menu in Bangalore.
            </p>

            <div className="space-y-4 pt-4">
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 hover:bg-white/15 transition-colors"
              >
                <div className="rounded-xl bg-[#68A86B] p-2.5 text-[#153D2B]">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#DDF2E3]/75">
                    WhatsApp Wholesale Desk
                  </p>
                  <p className="text-base font-semibold text-white">
                    {BUSINESS_INFO.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 hover:bg-white/15 transition-colors"
              >
                <div className="rounded-xl bg-[#DDF2E3] p-2.5 text-[#153D2B]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#DDF2E3]/75">
                    Click to Call
                  </p>
                  <p className="text-base font-semibold text-white">
                    {BUSINESS_INFO.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 hover:bg-white/15 transition-colors"
              >
                <div className="rounded-xl bg-[#DDF2E3] p-2.5 text-[#153D2B]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#DDF2E3]/75">
                    Email Inquiry
                  </p>
                  <p className="text-base font-semibold text-white">
                    {BUSINESS_INFO.email}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl bg-white/5 p-4 border border-white/10">
                <div className="rounded-xl bg-white/10 p-2.5 text-[#DDF2E3]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#DDF2E3]/75">
                    Service Area &amp; Registration
                  </p>
                  <p className="text-sm font-semibold text-white">
                    {BUSINESS_INFO.serviceArea} • FSSAI: {BUSINESS_INFO.fssaiRegNo}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#FAF8F1] p-6 sm:p-9 text-[#202820] shadow-2xl">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#153D2B]/10">
                <div>
                  <h3 className="font-display text-3xl font-semibold text-[#153D2B]">
                    Request a Wholesale Quote
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#202820]/70">
                    Minimum 8 days advance confirmation prior to PO generation for sowing
                    and harvest cycles.
                  </p>
                </div>
                <ShieldCheck className="h-6 w-6 text-[#286B45] shrink-0 hidden sm:block" />
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#153D2B]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      placeholder="Chef / Buyer Name"
                      className="mt-1.5 w-full rounded-xl border border-[#153D2B]/20 bg-white px-4 py-2.5 text-sm text-[#202820] focus:border-[#286B45] focus:outline-none focus:ring-2 focus:ring-[#DDF2E3]"
                    />
                    {errors.fullName && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="businessName"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#153D2B]"
                    >
                      Business Name *
                    </label>
                    <input
                      id="businessName"
                      type="text"
                      value={form.businessName}
                      onChange={(e) => handleChange('businessName', e.target.value)}
                      placeholder="Restaurant / Cafe / Hotel"
                      className="mt-1.5 w-full rounded-xl border border-[#153D2B]/20 bg-white px-4 py-2.5 text-sm text-[#202820] focus:border-[#286B45] focus:outline-none focus:ring-2 focus:ring-[#DDF2E3]"
                    />
                    {errors.businessName && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.businessName}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="businessType"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#153D2B]"
                    >
                      Restaurant / Cafe / Hotel Type *
                    </label>
                    <select
                      id="businessType"
                      value={form.businessType}
                      onChange={(e) => handleChange('businessType', e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#153D2B]/20 bg-white px-4 py-2.5 text-sm text-[#202820] focus:border-[#286B45] focus:outline-none focus:ring-2 focus:ring-[#DDF2E3]"
                    >
                      <option value="">Select kitchen type</option>
                      {BUSINESS_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.businessType && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.businessType}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#153D2B]"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="mt-1.5 w-full rounded-xl border border-[#153D2B]/20 bg-white px-4 py-2.5 text-sm text-[#202820] focus:border-[#286B45] focus:outline-none focus:ring-2 focus:ring-[#DDF2E3]"
                    />
                    {errors.phone && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#153D2B]"
                    >
                      Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="kitchen@yourrestaurant.com"
                      className="mt-1.5 w-full rounded-xl border border-[#153D2B]/20 bg-white px-4 py-2.5 text-sm text-[#202820] focus:border-[#286B45] focus:outline-none focus:ring-2 focus:ring-[#DDF2E3]"
                    />
                    {errors.email && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="deliveryFrequency"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#153D2B]"
                    >
                      Delivery Frequency *
                    </label>
                    <select
                      id="deliveryFrequency"
                      value={form.deliveryFrequency}
                      onChange={(e) =>
                        handleChange('deliveryFrequency', e.target.value)
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#153D2B]/20 bg-white px-4 py-2.5 text-sm text-[#202820] focus:border-[#286B45] focus:outline-none focus:ring-2 focus:ring-[#DDF2E3]"
                    >
                      <option value="">Select schedule</option>
                      {DELIVERY_FREQUENCIES.map((freq) => (
                        <option key={freq} value={freq}>
                          {freq}
                        </option>
                      ))}
                    </select>
                    {errors.deliveryFrequency && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.deliveryFrequency}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="requiredProducts"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#153D2B]"
                    >
                      Required Products *
                    </label>
                    <input
                      id="requiredProducts"
                      type="text"
                      value={effectiveRequiredProducts}
                      aria-invalid={Boolean(errors.requiredProducts)}
                      onChange={(e) =>
                        handleChange('requiredProducts', e.target.value)
                      }
                      placeholder="e.g. Purple Radish, Pea Shoots, Sunflower"
                      className="mt-1.5 w-full rounded-xl border border-[#153D2B]/20 bg-white px-4 py-2.5 text-sm text-[#202820] focus:border-[#286B45] focus:outline-none focus:ring-2 focus:ring-[#DDF2E3]"
                    />
                    {errors.requiredProducts && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.requiredProducts}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="requiredQuantity"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#153D2B]"
                    >
                      Required Quantity *
                    </label>
                    <input
                      id="requiredQuantity"
                      type="text"
                      value={effectiveRequiredQuantity}
                      aria-invalid={Boolean(errors.requiredQuantity)}
                      onChange={(e) =>
                        handleChange('requiredQuantity', e.target.value)
                      }
                      placeholder="e.g. 500g / 1.5 kg / Trial order"
                      className="mt-1.5 w-full rounded-xl border border-[#153D2B]/20 bg-white px-4 py-2.5 text-sm text-[#202820] focus:border-[#286B45] focus:outline-none focus:ring-2 focus:ring-[#DDF2E3]"
                    />
                    {errors.requiredQuantity && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.requiredQuantity}
                      </p>
                    )}
                  </div>
                </div>

                <label className="flex items-center gap-3 rounded-xl bg-[#F1F8F0] px-4 py-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={effectiveBespoke}
                    onChange={(e) =>
                      handleChange('interestedInBespoke', e.target.checked)
                    }
                    className="h-4 w-4 rounded accent-[#153D2B]"
                  />
                  <span className="text-sm font-medium text-[#153D2B]">
                    Interested in Bespoke Cultivation? (Specialty cultivars, custom blends,
                    or dedicated sowing schedule)
                  </span>
                </label>

                <div>
                  <label
                    htmlFor="additionalRequirements"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#153D2B]"
                  >
                    Additional Requirements
                  </label>
                  <textarea
                    id="additionalRequirements"
                    rows={3}
                    value={form.additionalRequirements}
                    onChange={(e) =>
                      handleChange('additionalRequirements', e.target.value)
                    }
                    placeholder="Preferred delivery window, tasting menu dates, or custom harvest stage notes..."
                    className="mt-1.5 w-full rounded-xl border border-[#153D2B]/20 bg-white px-4 py-2.5 text-sm text-[#202820] focus:border-[#286B45] focus:outline-none focus:ring-2 focus:ring-[#DDF2E3]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-full bg-[#153D2B] py-3.5 px-6 text-sm sm:text-base font-semibold text-white shadow-sm hover:bg-[#286B45] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {isSubmitting ? 'Preparing Inquiry...' : 'Request a Wholesale Quote'}
                </button>

                {/* Honest, Functional Dispatch & Spreadsheet Export Panel */}
                {preparedInquiry && (
                  <div className="rounded-2xl bg-[#DDF2E3] p-5 text-[#153D2B] ring-1 ring-[#286B45]/30 space-y-3">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-5 w-5 text-[#286B45] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-bold">
                          Inquiry {preparedInquiry.record.id} Ready to Send
                        </p>
                        <p className="mt-1 text-xs text-[#153D2B]/85 leading-relaxed">
                          {preparedInquiry.sheetStatus === 'sent'
                            ? 'Recorded to your connected Google Sheet. You can also dispatch via WhatsApp, Email, or download an Excel-ready CSV:'
                            : 'Saved locally in this browser. Dispatch via WhatsApp or Email, or download an Excel-ready CSV spreadsheet:'}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row flex-wrap gap-2.5">
                      <a
                        href={preparedInquiry.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#153D2B] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#286B45] transition-colors"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Send via WhatsApp
                      </a>
                      <a
                        href={preparedInquiry.mailtoUrl}
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#153D2B] ring-1 ring-[#153D2B]/20 hover:bg-[#F1F8F0] transition-colors"
                      >
                        <Mail className="h-4 w-4" />
                        Send via Email
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          downloadOrdersCsv(
                            [preparedInquiry.record],
                            `shivayana-order-${preparedInquiry.record.id}.csv`
                          )
                        }
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#153D2B] ring-1 ring-[#153D2B]/20 hover:bg-[#F1F8F0] transition-colors cursor-pointer"
                      >
                        <FileSpreadsheet className="h-4 w-4 text-[#286B45]" />
                        Download Excel (.csv)
                      </button>
                    </div>
                  </div>
                )}

                {recordedCount > 0 && (
                  <div className="flex items-center justify-between pt-1 text-xs text-[#202820]/70">
                    <span>
                      {recordedCount} inquiry {recordedCount === 1 ? 'record' : 'records'} saved in this browser
                    </span>
                    <button
                      type="button"
                      onClick={() => downloadOrdersCsv(getRecordedOrders())}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#286B45] hover:text-[#153D2B] underline cursor-pointer"
                    >
                      <FileSpreadsheet className="h-3.5 w-3.5" />
                      Export All (.csv)
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
