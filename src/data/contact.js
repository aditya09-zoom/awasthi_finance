/**
 * Central Business Contact Configuration — AWASTHI FINANCE
 *
 * IMPORTANT:
 * Do not invent phone numbers or contact details.
 * Update `phoneNumber`, `whatsappNumber`, `email`, and `officeAddress` below with
 * official verified AWASTHI FINANCE business contact details before deployment.
 *
 * Format notes:
 * - `phoneNumber`: E.164 or standard dialable string, e.g. '+919XXXXXXXXX' (leave '' until configured)
 * - `whatsappNumber`: Digits only with country code (no '+' or spaces), e.g. '919XXXXXXXXX' (leave '' until configured)
 */

export const CONTACT_CONFIG = {
  brandName: 'AWASTHI FINANCE',
  tagline: 'TRUSTED FINANCE PARTNER',
  /** Official dialable phone number (e.g. '+919XXXXXXXXX'). Leave empty string until verified number is provided. */
  phoneNumber: '',
  /** Formatted display phone label when configured (e.g. '+91 9XXXX XXXXX'). */
  phoneDisplay: '',
  /** Official WhatsApp business number in international digits-only format (e.g. '919XXXXXXXXX'). */
  whatsappNumber: '',
  /** Official business email address (leave empty string until verified). */
  email: '',
  /** Official office location / city summary */
  officeLocation: 'India — Personal & Commercial Loan Advisory Desk',
  workingHours: 'Monday – Saturday: 10:00 AM – 7:00 PM IST',
  defaultWhatsAppGreeting:
    'Hello AWASTHI FINANCE, I would like guidance on exploring suitable loan options.',
  /** Official verified social media profile URLs (leave empty string until verified URL is provided). */
  socialLinks: {
    facebook: 'https://www.facebook.com/Fastcredit.co',
    instagram: 'https://www.instagram.com/_fastcredit/',
    linkedin: 'https://www.linkedin.com/company/fastcredit/',
    twitter: 'https://x.com/__fastcredit',
    youtube: '',
  },
};

/**
 * Checks if a verified phone number is configured.
 */
export function hasConfiguredPhone() {
  return Boolean(CONTACT_CONFIG.phoneNumber && CONTACT_CONFIG.phoneNumber.trim().length >= 10);
}

/**
 * Checks if a verified WhatsApp business number is configured.
 */
export function hasConfiguredWhatsApp() {
  return Boolean(CONTACT_CONFIG.whatsappNumber && CONTACT_CONFIG.whatsappNumber.replace(/\D/g, '').length >= 10);
}

/**
 * Builds an official `wa.me` URL with `encodeURIComponent` pre-filled message.
 * - When `whatsappNumber` is configured, opens chat directly with that business number:
 *   `https://wa.me/91XXXXXXXXXX?text=...`
 * - When `whatsappNumber` is not yet configured, uses `https://wa.me/?text=...` so WhatsApp
 *   still launches cleanly with the customer's pre-filled encoded message without inventing a fake number.
 */
export function getWhatsAppUrl(customMessage) {
  const cleanDigits = (CONTACT_CONFIG.whatsappNumber || '').replace(/\D/g, '');
  const messageToEncode = customMessage || CONTACT_CONFIG.defaultWhatsAppGreeting;
  const encodedText = encodeURIComponent(messageToEncode);

  if (cleanDigits.length >= 10) {
    return `https://wa.me/${cleanDigits}?text=${encodedText}`;
  }
  return `https://wa.me/?text=${encodedText}`;
}

/**
 * Returns the `tel:` href for Call Now actions.
 * When `phoneNumber` is configured, returns `tel:<phoneNumber>`.
 * When unconfigured, returns `tel:` (paired with UI feedback guiding configuration or enquiry form use).
 */
export function getCallHref() {
  const cleaned = (CONTACT_CONFIG.phoneNumber || '').trim();
  return cleaned ? `tel:${cleaned}` : 'tel:';
}
