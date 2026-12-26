/**
 * Daily-Interest Overdraft Calculator Engine
 * Core Formula: Daily Interest = (Outstanding Balance * Annual Interest Rate) / (100 * 365)
 * Total Interest = Sum of daily interest over utilization period.
 *
 * Supports:
 * 1. 'constant' - Constant utilization throughout the period (No daily principal repayment)
 * 2. 'partial_2pct' - Balance reduces by 2% of initial utilization daily (Fast Credit verified scenario)
 * 3. 'equal_daily' - Balance reduces in equal daily installments to zero at period end (Fast Credit verified scenario)
 * 4. 'custom_tranches' - Multi-stage utilization slices where outstanding balance varies across days
 */

export const OVERDRAFT_SCENARIOS = [
  {
    id: 'constant',
    label: 'Constant Utilization (No Daily Repayment)',
    description: 'Interest is calculated on the full utilized amount for every day of the utilization period.',
  },
  {
    id: 'partial_2pct',
    label: 'Partial Paydown (2% Daily Principal Reduction)',
    description: 'Utilized balance reduces by 2% of the initial draw each subsequent day as cash inflows return.',
  },
  {
    id: 'equal_daily',
    label: 'Linear Paydown (Equal Daily Principal Reduction)',
    description: 'Utilized balance steps down in equal daily proportions across the utilization duration.',
  },
  {
    id: 'custom_tranches',
    label: 'Variable Utilization Tranches (Multi-Period Changes)',
    description: 'Model fluctuating working-capital drawdowns across distinct day periods within your overdraft limit.',
  },
];

export const OVERDRAFT_DEFAULTS = {
  overdraftLimit: 500000,
  amountUtilized: 200000,
  annualRate: 12,
  duration: 30,
  durationUnit: 'days', // 'days' | 'months'
  scenario: 'constant',
};

export function calculateOverdraft({
  overdraftLimit,
  amountUtilized,
  annualRate,
  duration,
  durationUnit = 'days',
  scenario = 'constant',
  tranches = [],
  startMonthIndex = new Date().getMonth(),
  startYear = new Date().getFullYear(),
  startDay = 1,
}) {
  const limit = typeof overdraftLimit === 'string' && overdraftLimit.trim() === '' ? NaN : Number(overdraftLimit);
  const utilized = typeof amountUtilized === 'string' && amountUtilized.trim() === '' ? NaN : Number(amountUtilized);
  const rate = typeof annualRate === 'string' && annualRate.trim() === '' ? NaN : Number(annualRate);
  const rawDuration = typeof duration === 'string' && duration.trim() === '' ? NaN : Number(duration);

  if (!Number.isFinite(limit) || limit <= 0) {
    return createEmptyODResult('Please enter a valid positive Overdraft Limit.');
  }
  if (limit > 1000000000) {
    return createEmptyODResult('Overdraft limit exceeds maximum calculation limit (₹100 Crore).');
  }
  if (!Number.isFinite(rate) || rate < 0 || rate > 60) {
    return createEmptyODResult('Please enter a valid annual interest rate between 0% and 60%.');
  }

  // Handle custom tranches mode vs standard modes
  if (scenario === 'custom_tranches') {
    if (!Array.isArray(tranches) || tranches.length === 0) {
      return createEmptyODResult('Add at least one utilization period to calculate variable overdraft interest.');
    }
    let totalDays = 0;
    let peakUtilized = 0;
    for (let idx = 0; idx < tranches.length; idx++) {
      const tAmt = Number(tranches[idx]?.amount);
      const tDays = Number(tranches[idx]?.days);
      if (!Number.isFinite(tAmt) || tAmt < 0) {
        return createEmptyODResult(`Period ${idx + 1}: Enter a valid non-negative utilized amount.`);
      }
      if (tAmt > limit) {
        return createEmptyODResult(`Period ${idx + 1}: Utilized amount cannot exceed the Overdraft Limit.`);
      }
      if (!Number.isFinite(tDays) || tDays < 1 || tDays > 365) {
        return createEmptyODResult(`Period ${idx + 1}: Duration must be between 1 and 365 days.`);
      }
      totalDays += Math.round(tDays);
      if (tAmt > peakUtilized) peakUtilized = tAmt;
    }
    if (totalDays > 730) {
      return createEmptyODResult('Combined tranche duration cannot exceed 730 days (2 years).');
    }

    return buildOverdraftOutput({
      limit,
      initialUtilized: peakUtilized,
      rate,
      totalDays,
      scenario,
      tranches,
      startYear,
      startMonthIndex,
      startDay,
    });
  }

  if (!Number.isFinite(utilized) || utilized < 0) {
    return createEmptyODResult('Please enter a valid non-negative Amount Utilized.');
  }
  if (utilized > limit) {
    return createEmptyODResult('Amount Utilized cannot exceed the sanctioned Overdraft Limit.');
  }
  if (!Number.isFinite(rawDuration) || rawDuration <= 0) {
    return createEmptyODResult('Please enter a valid positive utilization duration.');
  }

  const totalDays =
    durationUnit === 'months' ? Math.max(1, Math.round(rawDuration * 30)) : Math.max(1, Math.round(rawDuration));

  if (totalDays > 730) {
    return createEmptyODResult('Utilization duration cannot exceed 730 days (24 months).');
  }

  return buildOverdraftOutput({
    limit,
    initialUtilized: utilized,
    rate,
    totalDays,
    scenario,
    tranches: [],
    startYear,
    startMonthIndex,
    startDay,
  });
}

function buildOverdraftOutput({
  limit,
  initialUtilized,
  rate,
  totalDays,
  scenario,
  tranches,
  startYear,
  startMonthIndex,
  startDay,
}) {
  const dailyRateFactor = rate / 100 / 365;
  const dailySchedule = [];
  let cumulativeInterest = 0;
  let sumDailyBalances = 0;
  let peakUtilized = initialUtilized;

  const safeYear = Number.isInteger(startYear) ? startYear : new Date().getFullYear();
  const safeMonth = Number.isInteger(startMonthIndex) ? startMonthIndex : new Date().getMonth();
  const safeDay = Number.isInteger(startDay) && startDay >= 1 && startDay <= 28 ? startDay : 1;

  if (scenario === 'custom_tranches') {
    let dayCounter = 0;
    peakUtilized = 0;
    for (const tranche of tranches) {
      const tAmt = Number(tranche.amount);
      const tDays = Math.round(Number(tranche.days));
      if (tAmt > peakUtilized) peakUtilized = tAmt;

      for (let d = 0; d < tDays; d++) {
        const dateObj = new Date(safeYear, safeMonth, safeDay + dayCounter);
        const dailyInterest = tAmt * dailyRateFactor;
        cumulativeInterest += dailyInterest;
        sumDailyBalances += tAmt;

        dailySchedule.push({
          day: dayCounter + 1,
          date: dateObj.toLocaleDateString('en-IN'),
          balance: Number(tAmt.toFixed(2)),
          dailyInterest: Number(dailyInterest.toFixed(2)),
          dailyInterestExact: dailyInterest,
          cumulativeInterest: Number(cumulativeInterest.toFixed(2)),
        });
        dayCounter++;
      }
    }
  } else {
    for (let i = 0; i < totalDays; i++) {
      let balanceForDay = initialUtilized;
      if (scenario === 'partial_2pct') {
        balanceForDay = Math.max(0, initialUtilized * (1 - 0.02 * i));
      } else if (scenario === 'equal_daily') {
        balanceForDay = Math.max(0, initialUtilized - (initialUtilized / totalDays) * i);
      }

      const dateObj = new Date(safeYear, safeMonth, safeDay + i);
      const dailyInterest = balanceForDay * dailyRateFactor;
      cumulativeInterest += dailyInterest;
      sumDailyBalances += balanceForDay;

      dailySchedule.push({
        day: i + 1,
        date: dateObj.toLocaleDateString('en-IN'),
        balance: Number(balanceForDay.toFixed(2)),
        dailyInterest: Number(dailyInterest.toFixed(2)),
        dailyInterestExact: dailyInterest,
        cumulativeInterest: Number(cumulativeInterest.toFixed(2)),
      });
    }
  }

  const baseDailyInterest = initialUtilized * dailyRateFactor;
  const constantBenchmarkInterest = baseDailyInterest * totalDays;
  const averageUtilizedBalance = totalDays > 0 ? sumDailyBalances / totalDays : 0;
  const averageDailyInterest = totalDays > 0 ? cumulativeInterest / totalDays : 0;
  const equivalentMonthlyInterest = baseDailyInterest * 30;
  const interestSavedVsConstant = Math.max(0, constantBenchmarkInterest - cumulativeInterest);
  const totalAmountPayable = peakUtilized + cumulativeInterest;
  const unutilizedLimit = Math.max(0, limit - peakUtilized);
  const utilizationRatio = limit > 0 ? (peakUtilized / limit) * 100 : 0;

  return {
    isValid: true,
    error: null,
    overdraftLimit: limit,
    amountUtilized: peakUtilized,
    averageUtilizedBalance: Number(averageUtilizedBalance.toFixed(2)),
    unutilizedLimit,
    utilizationRatio: Number(utilizationRatio.toFixed(1)),
    annualRate: rate,
    totalDays,
    scenario,
    baseDailyInterest: Number(baseDailyInterest.toFixed(2)),
    averageDailyInterest: Number(averageDailyInterest.toFixed(2)),
    equivalentMonthlyInterest: Number(equivalentMonthlyInterest.toFixed(2)),
    constantBenchmarkInterest: Number(constantBenchmarkInterest.toFixed(2)),
    interestSavedVsConstant: Number(interestSavedVsConstant.toFixed(2)),
    totalInterestPayable: Number(cumulativeInterest.toFixed(2)),
    totalAmountPayable: Number(totalAmountPayable.toFixed(2)),
    dailySchedule,
  };
}

function createEmptyODResult(errorMessage) {
  return {
    isValid: false,
    error: errorMessage,
    overdraftLimit: 0,
    amountUtilized: 0,
    averageUtilizedBalance: 0,
    unutilizedLimit: 0,
    utilizationRatio: 0,
    annualRate: 0,
    totalDays: 0,
    scenario: 'constant',
    baseDailyInterest: 0,
    averageDailyInterest: 0,
    equivalentMonthlyInterest: 0,
    constantBenchmarkInterest: 0,
    interestSavedVsConstant: 0,
    totalInterestPayable: 0,
    totalAmountPayable: 0,
    dailySchedule: [],
  };
}
