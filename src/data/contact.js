export const CONTACT_CONFIG = {
  brandName: 'AWASTHI FINANCE',
  tagline: 'TRUSTED FINANCE PARTNER',
  phoneNumber: '+918920420668',

  phoneDisplay: '+91 89204 20668',
  whatsappNumber: '918920420668',
  email: '',

  officeLocation:
    'Shop No. O-6, First Floor, Jugved Complex, Gejha Road, Bhangel, Noida Sector 110',
  googleMapsUrl: 'https://maps.app.goo.gl/1txBd975zwDBLUzHA',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Awasthi%20Finance%2C%20Shop%20No.%20O-6%2C%20First%20Floor%2C%20Jugved%20Complex%2C%20Gejha%20Road%2C%20Bhangel%2C%20Noida%20Sector%20110&t=&z=16&ie=UTF8&iwloc=&output=embed',
  workingHours: 'Monday – Saturday: 10:00 AM – 7:00 PM IST',
  defaultWhatsAppGreeting:
    "Hi! I'm interested in your loan services. Can you help me?",
  socialLinks: {
    facebook: 'https://www.facebook.com/Fastcredit.co',
    instagram: 'https://www.instagram.com/_fastcredit/',
    linkedin: 'https://www.linkedin.com/company/fastcredit/',
    twitter: 'https://x.com/__fastcredit',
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
