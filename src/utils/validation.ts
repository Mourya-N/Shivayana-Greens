import { type InquiryFormData } from './whatsapp';

export type FormErrors = Partial<Record<keyof InquiryFormData, string>>;

export function validateInquiryForm(data: InquiryFormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.fullName.trim() || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!data.businessName.trim() || data.businessName.trim().length < 2) {
    errors.businessName = 'Please enter your restaurant, cafe, or hotel name.';
  }

  if (!data.businessType.trim()) {
    errors.businessType = 'Please select your kitchen or business type.';
  }

  const digits = data.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 13) {
    errors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email.trim() || !emailRegex.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!data.requiredProducts.trim()) {
    errors.requiredProducts = 'Please list the microgreens varieties you need.';
  }

  if (!data.requiredQuantity.trim()) {
    errors.requiredQuantity = 'Please specify your estimated quantity (e.g. 500g, 1.5kg).';
  }

  if (!data.deliveryFrequency.trim()) {
    errors.deliveryFrequency = 'Please select a delivery frequency.';
  }

  return errors;
}
