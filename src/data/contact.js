export const CONTACT_CONFIG = {
  brandName: 'AWASTHI FINANCE',
  tagline: 'TRUSTED FINANCE PARTNER',
  phoneNumber: '+917840008771',

  phoneDisplay: '+91 78400 08771',
  whatsappNumber: '917840008771',
  email: '',

  officeLocation: 'India — Personal & Commercial Loan Advisory Desk',
  workingHours: 'Monday – Saturday: 10:00 AM – 7:00 PM IST',
  defaultWhatsAppGreeting:
    "Hi! I'm interested in your loan services. Can you help me?",
  socialLinks: {
    facebook: 'https://www.facebook.com/Fastcredit.co',
    instagram: 'https://www.instagram.com/_fastcredit/',
    linkedin: 'https://www.linkedin.com/company/fastcredit/',
    twitter: 'https://x.com/__fastcredit',
    youtube: '',
  },
};

export function hasConfiguredPhone() {
  return Boolean(CONTACT_CONFIG.phoneNumber && CONTACT_CONFIG.phoneNumber.trim().length >= 10);
}

export function hasConfiguredWhatsApp() {
  return Boolean(CONTACT_CONFIG.whatsappNumber && CONTACT_CONFIG.whatsappNumber.replace(/\D/g, '').length >= 10);
}

export function getWhatsAppUrl(customMessage) {
  const cleanDigits = (CONTACT_CONFIG.whatsappNumber || '').replace(/\D/g, '');
  const messageToEncode = customMessage || CONTACT_CONFIG.defaultWhatsAppGreeting;
  const encodedText = encodeURIComponent(messageToEncode);

  if (cleanDigits.length >= 10) {
    return `https://wa.me/${cleanDigits}?text=${encodedText}`;
  }
  return `https://wa.me/?text=${encodedText}`;
}

export function getCallHref() {
  const cleaned = (CONTACT_CONFIG.phoneNumber || '').trim();
  return cleaned ? `tel:${cleaned}` : 'tel:';
}
