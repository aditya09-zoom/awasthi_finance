/**
 * Currency & Number Formatting Utilities (Indian & Standard Formats)
 */

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const inrDecimalFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const numberFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

export function formatINR(amount, showDecimals = false) {
  const num = Number(amount);
  if (!Number.isFinite(num)) return showDecimals ? '₹0.00' : '₹0';
  return showDecimals ? inrDecimalFormatter.format(num) : inrFormatter.format(Math.round(num));
}

export function formatNumberIN(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return '0';
  return numberFormatter.format(Math.round(num));
}

export function formatCompactINR(amount) {
  const num = Number(amount);
  if (!Number.isFinite(num) || num === 0) return '₹0';
  const abs = Math.abs(num);
  const sign = num < 0 ? '-' : '';
  if (abs >= 10000000) {
    const cr = abs / 10000000;
    return `${sign}₹${Number.isInteger(cr) ? cr : cr.toFixed(2).replace(/\.?0+$/, '')} Cr`;
  }
  if (abs >= 100000) {
    const lakh = abs / 100000;
    return `${sign}₹${Number.isInteger(lakh) ? lakh : lakh.toFixed(2).replace(/\.?0+$/, '')} L`;
  }
  if (abs >= 1000) {
    const k = abs / 1000;
    return `${sign}₹${Number.isInteger(k) ? k : k.toFixed(1).replace(/\.0$/, '')}K`;
  }
  return `${sign}₹${Math.round(abs)}`;
}
