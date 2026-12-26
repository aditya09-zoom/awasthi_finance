/**
 * Reducing-Balance EMI Calculator Engine
 * Formula: EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
 * Handles zero interest rate, decimals, large values, invalid/negative/empty inputs,
 * Months / Years tenure toggle, and Calendar-Year + Monthly Amortization Schedules.
 */

export const MONTHS_LIST = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export const EMI_DEFAULTS = {
  loanAmount: 500000,
  annualRate: 10.5,
  tenure: 5,
  tenureUnit: 'years', // 'years' | 'months'
};

export const MAX_SAFE_LOAN_AMOUNT = 1000000000; // ₹100 Crore
export const MAX_SAFE_MONTHS = 480; // 40 Years
export const MAX_SAFE_RATE = 60; // 60% p.a.

export function calculateEMI({
  loanAmount,
  annualRate,
  tenure,
  tenureUnit = 'years',
  startMonthIndex = new Date().getMonth(),
  startYear = new Date().getFullYear(),
}) {
  const rawPrincipal = typeof loanAmount === 'string' && loanAmount.trim() === '' ? NaN : Number(loanAmount);
  const rawRate = typeof annualRate === 'string' && annualRate.trim() === '' ? NaN : Number(annualRate);
  const rawTenure = typeof tenure === 'string' && tenure.trim() === '' ? NaN : Number(tenure);

  if (!Number.isFinite(rawPrincipal) || rawPrincipal <= 0) {
    return createEmptyEMIResult('Please enter a valid positive loan amount.');
  }
  if (rawPrincipal > MAX_SAFE_LOAN_AMOUNT) {
    return createEmptyEMIResult('Loan amount exceeds maximum supported calculation limit (₹100 Crore).');
  }
  if (!Number.isFinite(rawRate) || rawRate < 0) {
    return createEmptyEMIResult('Annual interest rate cannot be empty or negative.');
  }
  if (rawRate > MAX_SAFE_RATE) {
    return createEmptyEMIResult('Please enter an annual interest rate up to 60% p.a.');
  }
  if (!Number.isFinite(rawTenure) || rawTenure <= 0) {
    return createEmptyEMIResult('Please enter a valid positive loan tenure.');
  }

  const totalMonths =
    tenureUnit === 'years' ? Math.max(1, Math.round(rawTenure * 12)) : Math.max(1, Math.round(rawTenure));

  if (totalMonths > MAX_SAFE_MONTHS) {
    return createEmptyEMIResult('Loan tenure cannot exceed 40 years (480 months).');
  }

  const P = rawPrincipal;
  const r = rawRate / 12 / 100;
  const n = totalMonths;

  let emiRaw = 0;
  if (r === 0) {
    emiRaw = P / n;
  } else {
    const factor = Math.pow(1 + r, n);
    if (!Number.isFinite(factor) || factor <= 1) {
      emiRaw = P / n;
    } else {
      emiRaw = (P * r * factor) / (factor - 1);
    }
  }

  const totalPaymentRaw = r === 0 ? P : emiRaw * n;
  const totalInterestRaw = Math.max(0, totalPaymentRaw - P);

  // Build month-by-month and calendar-year amortization schedules
  let remainingBalance = P;
  const monthlySchedule = [];
  const yearlyMap = new Map();

  const safeStartMonth =
    Number.isInteger(startMonthIndex) && startMonthIndex >= 0 && startMonthIndex < 12
      ? startMonthIndex
      : 0;
  const safeStartYear = Number.isInteger(startYear) && startYear >= 2000 ? startYear : new Date().getFullYear();

  for (let i = 0; i < n; i++) {
    const absoluteMonth = safeStartMonth + i;
    const calendarYear = safeStartYear + Math.floor(absoluteMonth / 12);
    const monthIndex = absoluteMonth % 12;
    const monthName = MONTHS_LIST[monthIndex];

    const interestForMonth = r === 0 ? 0 : remainingBalance * r;
    const isLastInstallment = i === n - 1;
    const principalForMonth = isLastInstallment
      ? remainingBalance
      : Math.min(remainingBalance, Math.max(0, emiRaw - interestForMonth));

    const paymentForMonth = principalForMonth + interestForMonth;
    remainingBalance = isLastInstallment ? 0 : Math.max(0, remainingBalance - principalForMonth);

    const paidPercentage = P > 0 ? Math.min(100, ((P - remainingBalance) / P) * 100) : 100;

    const monthEntry = {
      installmentNumber: i + 1,
      year: calendarYear,
      monthIndex,
      monthName,
      principal: Math.round(principalForMonth),
      principalExact: principalForMonth,
      interest: Math.round(interestForMonth),
      interestExact: interestForMonth,
      totalPayment: Math.round(paymentForMonth),
      totalPaymentExact: paymentForMonth,
      balance: Math.round(remainingBalance),
      balanceExact: remainingBalance,
      loanPaidToDate: Number(paidPercentage.toFixed(2)),
    };

    monthlySchedule.push(monthEntry);

    if (!yearlyMap.has(calendarYear)) {
      yearlyMap.set(calendarYear, {
        year: calendarYear,
        principalExact: 0,
        interestExact: 0,
        totalPaymentExact: 0,
        principalSumRounded: 0,
        interestSumRounded: 0,
        totalPaymentSumRounded: 0,
        balance: 0,
        loanPaidToDate: 0,
        months: [],
      });
    }

    const yearGroup = yearlyMap.get(calendarYear);
    yearGroup.principalExact += principalForMonth;
    yearGroup.interestExact += interestForMonth;
    yearGroup.totalPaymentExact += paymentForMonth;
    yearGroup.principalSumRounded += monthEntry.principal;
    yearGroup.interestSumRounded += monthEntry.interest;
    yearGroup.totalPaymentSumRounded += monthEntry.totalPayment;
    yearGroup.balance = monthEntry.balance;
    yearGroup.loanPaidToDate = monthEntry.loanPaidToDate;
    yearGroup.months.push(monthEntry);
  }

  const yearlySchedule = Array.from(yearlyMap.values()).map((yr) => ({
    year: yr.year,
    principal: Math.round(yr.principalExact),
    interest: Math.round(yr.interestExact),
    totalPayment: Math.round(yr.totalPaymentExact),
    balance: yr.balance,
    loanPaidToDate: yr.loanPaidToDate,
    monthsCount: yr.months.length,
    months: yr.months,
  }));

  const principalPercentage = totalPaymentRaw > 0 ? (P / totalPaymentRaw) * 100 : 100;
  const interestPercentage = totalPaymentRaw > 0 ? (totalInterestRaw / totalPaymentRaw) * 100 : 0;

  return {
    isValid: true,
    error: null,
    principal: P,
    annualRate: rawRate,
    totalMonths: n,
    emi: Math.round(emiRaw),
    emiExact: emiRaw,
    totalInterest: Math.round(totalInterestRaw),
    totalInterestExact: totalInterestRaw,
    totalPayment: Math.round(totalPaymentRaw),
    totalPaymentExact: totalPaymentRaw,
    principalPercentage: Number(principalPercentage.toFixed(1)),
    interestPercentage: Number(interestPercentage.toFixed(1)),
    monthlySchedule,
    yearlySchedule,
  };
}

function createEmptyEMIResult(errorMessage) {
  return {
    isValid: false,
    error: errorMessage,
    principal: 0,
    annualRate: 0,
    totalMonths: 0,
    emi: 0,
    emiExact: 0,
    totalInterest: 0,
    totalInterestExact: 0,
    totalPayment: 0,
    totalPaymentExact: 0,
    principalPercentage: 0,
    interestPercentage: 0,
    monthlySchedule: [],
    yearlySchedule: [],
  };
}
