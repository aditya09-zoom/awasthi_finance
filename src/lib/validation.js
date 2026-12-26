/**
 * Form Validation Rules & WhatsApp Enquiry Message Builder
 */

export const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;
export const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

export const ENQUIRY_VALIDATION_RULES = {
  fullName: {
    required: 'Full name is required.',
    minLength: {
      value: 2,
      message: 'Please enter at least 2 characters.',
    },
    maxLength: {
      value: 80,
      message: 'Name cannot exceed 80 characters.',
    },
    validate: (val) => (val && val.trim().length >= 2) || 'Please enter your full name.',
  },
  mobileNumber: {
    required: '10-digit Indian mobile number is required.',
    validate: (val) => {
      const cleaned = String(val || '').replace(/\s+/g, '');
      return (
        INDIAN_MOBILE_REGEX.test(cleaned) ||
        'Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.'
      );
    },
  },
  email: {
    required: 'Email address is required.',
    pattern: {
      value: EMAIL_REGEX,
      message: 'Please enter a valid email address (e.g. name@example.com).',
    },
  },
  loanType: {
    required: 'Please select a loan or financial service category.',
  },
  loanAmount: {
    required: 'Required loan amount is mandatory.',
    validate: (val) => {
      const cleaned = String(val || '').replace(/,/g, '').trim();
      const num = Number(cleaned);
      if (!cleaned || !Number.isFinite(num) || num <= 0) {
        return 'Please enter a valid positive loan amount.';
      }
      if (num < 10000) {
        return 'Minimum loan enquiry amount is ₹10,000.';
      }
      if (num > 1000000000) {
        return 'Please enter an amount up to ₹100 Crore.';
      }
      return true;
    },
  },
  message: {
    maxLength: {
      value: 600,
      message: 'Message cannot exceed 600 characters.',
    },
  },
};

export function formatWhatsAppEnquiryMessage({
  fullName,
  mobileNumber,
  email,
  loanType,
  loanAmount,
  message,
}) {
  const numAmount = Number(String(loanAmount).replace(/,/g, '').trim());
  const formattedAmount = Number.isFinite(numAmount)
    ? new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
      }).format(numAmount)
    : loanAmount;

  const lines = [
    '*New Loan Enquiry — AWASTHI FINANCE*',
    '-----------------------------------',
    `*Full Name:* ${String(fullName).trim()}`,
    `*Mobile Number:* +91 ${String(mobileNumber).trim()}`,
    `*Email Address:* ${String(email).trim()}`,
    `*Loan Category:* ${String(loanType).trim()}`,
    `*Required Amount:* ${formattedAmount}`,
  ];

  if (message && String(message).trim()) {
    lines.push(`*Additional Notes:* ${String(message).trim()}`);
  }

  lines.push('-----------------------------------');
  lines.push('Hello AWASTHI FINANCE team, please share guidance on suitable options for the above requirement.');

  return lines.join('\n');
}
