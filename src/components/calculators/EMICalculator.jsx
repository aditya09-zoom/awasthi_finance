'use client';

import { useState, useMemo, Fragment } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from 'recharts';
import {
  RotateCcw,
  ChevronDown,
  ChevronRight,
  AlertCircle,
  Calendar,
  ArrowRight,
  IndianRupee,
  Percent,
  Clock,
} from 'lucide-react';
import {
  calculateEMI,
  EMI_DEFAULTS,
  MONTHS_LIST,
} from '@/lib/emiCalculator';
import { formatINR, formatCompactINR } from '@/lib/formatters';
import Button from '@/components/common/Button';
import Reveal from '@/components/common/Reveal';

const CHART_COLORS = ['#0B1B3F', '#D4AF37'];

export default function EMICalculator({
  initialAmount = EMI_DEFAULTS.loanAmount,
  initialRate = EMI_DEFAULTS.annualRate,
  initialTenure = EMI_DEFAULTS.tenure,
  initialUnit = EMI_DEFAULTS.tenureUnit,
  compactPreview = false,
}) {
  const [initialDate] = useState(() => {
    const d = new Date();
    return { month: d.getMonth(), year: d.getFullYear() };
  });
  const [loanAmountInput, setLoanAmountInput] = useState(String(initialAmount));
  const [annualRateInput, setAnnualRateInput] = useState(String(initialRate));
  const [tenureInput, setTenureInput] = useState(String(initialTenure));
  const [tenureUnit, setTenureUnit] = useState(initialUnit); // 'years' | 'months'
  const [startMonthIndex, setStartMonthIndex] = useState(initialDate.month);
  const [startYear, setStartYear] = useState(initialDate.year);
  const [expandedYears, setExpandedYears] = useState({});
  const [isResetting, setIsResetting] = useState(false);

  const yearOptions = useMemo(
    () => Array.from({ length: 10 }, (_, idx) => initialDate.year + idx),
    [initialDate.year]
  );

  const result = useMemo(
    () =>
      calculateEMI({
        loanAmount: loanAmountInput,
        annualRate: annualRateInput,
        tenure: tenureInput,
        tenureUnit,
        startMonthIndex,
        startYear,
      }),
    [loanAmountInput, annualRateInput, tenureInput, tenureUnit, startMonthIndex, startYear]
  );

  const handleUnitChange = (newUnit) => {
    if (newUnit === tenureUnit) return;
    const currentVal = Number(tenureInput);
    if (Number.isFinite(currentVal) && currentVal > 0) {
      if (newUnit === 'months') {
        setTenureInput(String(Math.min(480, Math.max(1, Math.round(currentVal * 12)))));
      } else {
        const yrs = Math.max(1, Number((currentVal / 12).toFixed(1)));
        setTenureInput(String(yrs));
      }
    }
    setTenureUnit(newUnit);
  };

  const handleReset = () => {
    setIsResetting(true);
    setLoanAmountInput(String(initialAmount));
    setAnnualRateInput(String(initialRate));
    setTenureInput(String(initialTenure));
    setTenureUnit(initialUnit);
    setStartMonthIndex(new Date().getMonth());
    setStartYear(new Date().getFullYear());
    setExpandedYears({});
    setTimeout(() => setIsResetting(false), 220);
  };

  const toggleYearExpand = (year) => {
    setExpandedYears((prev) => ({
      ...prev,
      [year]: !prev[year],
    }));
  };

  const pieData = useMemo(() => {
    if (!result.isValid) return [];
    return [
      { name: 'Principal Amount', value: Math.round(result.principal) },
      { name: 'Total Interest', value: Math.round(result.totalInterest) },
    ];
  }, [result]);

  const sliderAmount = Math.min(10000000, Math.max(50000, Number(loanAmountInput) || 50000));
  const sliderRate = Math.min(30, Math.max(0, Number(annualRateInput) || 0));
  const maxTenureSlider = tenureUnit === 'years' ? 30 : 360;
  const sliderTenure = Math.min(maxTenureSlider, Math.max(1, Number(tenureInput) || 1));

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Main Calculator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-stretch">
        {/* Left Column: Interactive Inputs & Sliders */}
        <Reveal direction="left" className="lg:col-span-7 flex flex-col min-w-0">
          <div className="flex-1 bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-card border border-slate-200/90 flex flex-col justify-between gap-6 sm:gap-7 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <h3 className="font-heading text-lg sm:text-xl font-bold text-navy">
                Configure Loan Parameters
              </h3>
              <p className="text-xs sm:text-sm text-slatepro mt-0.5">
                Adjust sliders or type exact values—results update in real time.
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              disabled={isResetting}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-navy bg-surface border border-slate-200 hover:border-gold hover:bg-gold-muted transition-colors"
            >
              <RotateCcw
                className={`w-3.5 h-3.5 text-gold-dark ${isResetting ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>Reset</span>
            </button>
          </div>

          {/* 1. Loan Amount */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="emi-loan-amount" className="text-sm font-semibold text-navy">
                Loan Amount (₹)
              </label>
              <div className="relative w-44 sm:w-52">
                <span
                  aria-hidden="true"
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slatepro font-semibold text-sm"
                >
                  ₹
                </span>
                <input
                  id="emi-loan-amount"
                  type="number"
                  inputMode="decimal"
                  min="1"
                  max="1000000000"
                  step="10000"
                  value={loanAmountInput}
                  onChange={(e) => setLoanAmountInput(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-300 bg-surface text-right font-bold text-navy text-sm focus:border-navy"
                />
              </div>
            </div>
            <input
              type="range"
              aria-label="Adjust loan amount slider"
              min="50000"
              max="10000000"
              step="25000"
              value={sliderAmount}
              onChange={(e) => setLoanAmountInput(e.target.value)}
              className="w-full af-slider"
            />
            <div className="flex justify-between text-xs text-slatepro">
              <span>₹50K</span>
              <span className="font-medium text-navy">
                {Number(loanAmountInput) > 0 ? formatCompactINR(loanAmountInput) : '—'}
              </span>
              <span>₹1 Cr (Type higher if needed)</span>
            </div>
          </div>

          {/* 2. Annual Interest Rate */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="emi-interest-rate" className="text-sm font-semibold text-navy">
                Annual Interest Rate (% p.a.)
              </label>
              <div className="relative w-36 sm:w-44">
                <input
                  id="emi-interest-rate"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  max="60"
                  step="0.05"
                  value={annualRateInput}
                  onChange={(e) => setAnnualRateInput(e.target.value)}
                  className="w-full pl-3 pr-8 py-2 rounded-xl border border-slate-300 bg-surface text-right font-bold text-navy text-sm focus:border-navy"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slatepro font-semibold text-sm"
                >
                  %
                </span>
              </div>
            </div>
            <input
              type="range"
              aria-label="Adjust annual interest rate slider"
              min="0"
              max="30"
              step="0.1"
              value={sliderRate}
              onChange={(e) => setAnnualRateInput(e.target.value)}
              className="w-full af-slider"
            />
            <div className="flex justify-between text-xs text-slatepro">
              <span>0% (Zero-interest supported)</span>
              <span>15%</span>
              <span>30%</span>
            </div>
          </div>

          {/* 3. Loan Tenure + Months / Years Toggle */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <label htmlFor="emi-tenure" className="text-sm font-semibold text-navy">
                  Loan Tenure
                </label>
                <div
                  role="group"
                  aria-label="Select loan tenure unit"
                  className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200"
                >
                  <button
                    type="button"
                    aria-pressed={tenureUnit === 'years'}
                    onClick={() => handleUnitChange('years')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                      tenureUnit === 'years'
                        ? 'bg-navy text-gold shadow-xs'
                        : 'text-slatepro hover:text-navy'
                    }`}
                  >
                    Years
                  </button>
                  <button
                    type="button"
                    aria-pressed={tenureUnit === 'months'}
                    onClick={() => handleUnitChange('months')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                      tenureUnit === 'months'
                        ? 'bg-navy text-gold shadow-xs'
                        : 'text-slatepro hover:text-navy'
                    }`}
                  >
                    Months
                  </button>
                </div>
              </div>

              <div className="relative w-36 sm:w-44">
                <input
                  id="emi-tenure"
                  type="number"
                  inputMode="decimal"
                  min="1"
                  max={tenureUnit === 'years' ? '40' : '480'}
                  step={tenureUnit === 'years' ? '0.5' : '1'}
                  value={tenureInput}
                  onChange={(e) => setTenureInput(e.target.value)}
                  className="w-full pl-3 pr-16 py-2 rounded-xl border border-slate-300 bg-surface text-right font-bold text-navy text-sm focus:border-navy"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slatepro font-medium text-xs"
                >
                  {tenureUnit === 'years' ? 'Yrs' : 'Mos'}
                </span>
              </div>
            </div>

            <input
              type="range"
              aria-label="Adjust loan tenure slider"
              min="1"
              max={maxTenureSlider}
              step="1"
              value={sliderTenure}
              onChange={(e) => setTenureInput(e.target.value)}
              className="w-full af-slider"
            />
            <div className="flex justify-between text-xs text-slatepro">
              <span>{tenureUnit === 'years' ? '1 Year' : '1 Month'}</span>
              {result.isValid && (
                <span className="font-medium text-navy">
                  Total {result.totalMonths} Monthly Installments
                </span>
              )}
              <span>{tenureUnit === 'years' ? '30 Years' : '360 Months'}</span>
            </div>
          </div>

          {/* 4. Schedule Start Date (Full Page Mode) */}
          {!compactPreview && (
            <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="emi-start-month" className="block text-xs font-semibold text-slatepro mb-1.5">
                  Repayment Start Month
                </label>
                <div className="relative">
                  <Calendar
                    className="w-4 h-4 text-gold-dark absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <select
                    id="emi-start-month"
                    value={startMonthIndex}
                    onChange={(e) => setStartMonthIndex(Number(e.target.value))}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-surface text-sm font-semibold text-navy"
                  >
                    {MONTHS_LIST.map((m, i) => (
                      <option key={m} value={i}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="emi-start-year" className="block text-xs font-semibold text-slatepro mb-1.5">
                  Repayment Start Year
                </label>
                <select
                  id="emi-start-year"
                  value={startYear}
                  onChange={(e) => setStartYear(Number(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-surface text-sm font-semibold text-navy"
                >
                  {yearOptions.map((yr) => (
                    <option key={yr} value={yr}>
                      {yr}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Validation Feedback */}
          {!result.isValid && (
            <div
              role="alert"
              className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-300 text-navy text-sm"
            >
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="font-medium">{result.error}</p>
            </div>
          )}
          </div>
        </Reveal>

        {/* Right Column: Real-Time EMI Summary & Pie Breakdown */}
        <Reveal direction="right" delay={0.08} className="lg:col-span-5 flex flex-col min-w-0">
          <div className="flex-1 bg-navy text-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-card-hover border border-gold/30 flex flex-col justify-between gap-5 sm:gap-6 min-w-0">
          <div className="text-center pb-5 border-b border-white/10">
            <p className="text-xs font-bold uppercase tracking-widest text-gold mb-2">
              Estimated Monthly EMI
            </p>
            <p
              aria-live="polite"
              className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight"
            >
              {result.isValid ? formatINR(result.emi) : '₹0'}
            </p>
            <p className="text-xs text-slate-300 mt-2">
              {result.isValid
                ? `Across ${result.totalMonths} monthly installments at ${result.annualRate}% p.a.`
                : 'Enter valid loan details to view EMI'}
            </p>
          </div>

          {/* Interactive Donut Chart */}
          <figure className="w-full" aria-label="Principal versus total interest breakdown chart">
            <div className="h-52 w-full">
              {result.isValid ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={56}
                      outerRadius={82}
                      paddingAngle={result.totalInterest > 0 ? 3 : 0}
                      dataKey="value"
                      stroke="none"
                    >
                      <Cell fill="#FFFFFF" />
                      <Cell fill="#D4AF37" />
                    </Pie>
                    <Tooltip
                      formatter={(val) => formatINR(val)}
                      contentStyle={{
                        backgroundColor: '#07122B',
                        borderColor: '#D4AF37',
                        borderRadius: '12px',
                        color: '#FFFFFF',
                        fontSize: '13px',
                      }}
                      itemStyle={{ color: '#FFFFFF' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-xs text-slate-400">
                  Chart updates automatically with valid inputs
                </div>
              )}
            </div>
            <figcaption className="flex items-center justify-center gap-6 text-xs text-slate-200 mt-1">
              <span className="inline-flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-white" aria-hidden="true" />
                <span>Principal ({result.principalPercentage}%)</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-gold" aria-hidden="true" />
                <span>Interest ({result.interestPercentage}%)</span>
              </span>
            </figcaption>
          </figure>

          {/* Breakdown Metrics */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between px-4 py-3 rounded-2xl bg-white/5 border border-white/10">
              <span className="text-xs sm:text-sm text-slate-300 inline-flex items-center gap-2">
                <IndianRupee className="w-4 h-4 text-gold" aria-hidden="true" />
                Principal Amount
              </span>
              <span className="text-sm sm:text-base font-bold text-white">
                {formatINR(result.principal)}
              </span>
            </div>

            <div className="flex items-center justify-between px-4 py-3 rounded-2xl bg-white/5 border border-white/10">
              <span className="text-xs sm:text-sm text-slate-300 inline-flex items-center gap-2">
                <Percent className="w-4 h-4 text-gold" aria-hidden="true" />
                Total Interest Payable
              </span>
              <span className="text-sm sm:text-base font-bold text-gold-light">
                {formatINR(result.totalInterest)}
              </span>
            </div>

            <div className="flex items-center justify-between px-4 py-3.5 rounded-2xl bg-gold/15 border border-gold/40">
              <span className="text-xs sm:text-sm font-semibold text-gold-light inline-flex items-center gap-2">
                <Clock className="w-4 h-4 text-gold" aria-hidden="true" />
                Total Payment (Principal + Interest)
              </span>
              <span className="text-base sm:text-lg font-extrabold text-white">
                {formatINR(result.totalPayment)}
              </span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            {compactPreview ? (
              <>
                <Button href="/emi-calculator" variant="gold" className="w-full">
                  <span>Open Full EMI Schedule</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
                <Button href="/apply" variant="outlineLight" className="w-full sm:w-auto shrink-0">
                  <span>Apply Now</span>
                </Button>
              </>
            ) : (
              <Button
                href={`/apply?amount=${encodeURIComponent(String(result.principal || ''))}`}
                variant="gold"
                className="w-full"
              >
                <span>Enquire for This Loan Structure</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            )}
          </div>
          </div>
        </Reveal>
      </div>

      {/* Full Page Extras: Yearly Bar Chart + Expandable Amortization Schedule Table */}
      {!compactPreview && result.isValid && result.yearlySchedule.length > 0 && (
        <div className="space-y-10">
          {/* Annual Principal vs Interest Stacked Chart */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-200/90">
            <div className="mb-6">
              <h3 className="font-heading text-xl font-bold text-navy">
                Annual Repayment Trajectory
              </h3>
              <p className="text-sm text-slatepro mt-1">
                Visual comparison of annual principal reduction versus annual interest serviced each calendar year.
              </p>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={result.yearlySchedule} margin={{ top: 10, right: 16, left: 4, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="year" tick={{ fill: '#0B1B3F', fontSize: 12 }} />
                  <YAxis
                    tickFormatter={(v) => formatCompactINR(v)}
                    tick={{ fill: '#64748B', fontSize: 12 }}
                    width={72}
                  />
                  <Tooltip
                    formatter={(val) => formatINR(val)}
                    contentStyle={{
                      backgroundColor: '#0B1B3F',
                      borderColor: '#D4AF37',
                      borderRadius: '12px',
                      color: '#FFFFFF',
                    }}
                  />
                  <Legend />
                  <Bar dataKey="principal" name="Principal (A)" stackId="a" fill={CHART_COLORS[0]} radius={[0, 0, 4, 4]} />
                  <Bar dataKey="interest" name="Interest (B)" stackId="a" fill={CHART_COLORS[1]} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Expandable Year-wise & Month-wise Amortization Table */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-200/90">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div>
                <h3
                  id="emi-schedule-caption"
                  className="font-heading text-xl font-bold text-navy"
                >
                  Year-Wise &amp; Month-Wise Amortization Schedule
                </h3>
                <p className="text-sm text-slatepro mt-1">
                  Select any year row to expand its detailed monthly reducing-balance schedule.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const anyOpen = Object.values(expandedYears).some(Boolean);
                  if (anyOpen) {
                    setExpandedYears({});
                  } else {
                    const next = {};
                    result.yearlySchedule.forEach((y) => {
                      next[y.year] = true;
                    });
                    setExpandedYears(next);
                  }
                }}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-navy bg-surface border border-slate-200 hover:border-gold hover:bg-gold-muted transition-colors"
              >
                {Object.values(expandedYears).some(Boolean) ? 'Collapse All Years' : 'Expand All Years'}
              </button>
            </div>

            <div
              tabIndex={0}
              role="region"
              aria-labelledby="emi-schedule-caption"
              className="af-table-region rounded-2xl border border-slate-200 max-h-[540px] overflow-auto"
            >
              <table className="w-full min-w-[680px] text-left border-collapse">
                <caption className="sr-only">
                  Loan repayment amortization breakdown by calendar year and month
                </caption>
                <thead className="sticky top-0 z-10 bg-navy text-white text-xs uppercase tracking-wider">
                  <tr>
                    <th scope="col" className="py-3.5 px-4 font-bold">
                      Year / Month
                    </th>
                    <th scope="col" className="py-3.5 px-4 font-bold text-right">
                      Principal (A)
                    </th>
                    <th scope="col" className="py-3.5 px-4 font-bold text-right">
                      Interest (B)
                    </th>
                    <th scope="col" className="py-3.5 px-4 font-bold text-right">
                      Total Payment (A + B)
                    </th>
                    <th scope="col" className="py-3.5 px-4 font-bold text-right">
                      Closing Balance
                    </th>
                    <th scope="col" className="py-3.5 px-4 font-bold text-right">
                      Loan Paid %
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {result.yearlySchedule.map((yr) => {
                    const isOpen = Boolean(expandedYears[yr.year]);
                    return (
                      <Fragment key={yr.year}>
                        <tr className="bg-surface hover:bg-gold-muted/60 transition-colors font-semibold text-navy">
                          <th scope="row" className="py-3.5 px-4">
                            <button
                              type="button"
                              onClick={() => toggleYearExpand(yr.year)}
                              aria-expanded={isOpen}
                              className="inline-flex items-center gap-2 font-bold text-navy hover:text-gold-dark"
                            >
                              {isOpen ? (
                                <ChevronDown className="w-4 h-4 text-gold-dark" aria-hidden="true" />
                              ) : (
                                <ChevronRight className="w-4 h-4 text-gold-dark" aria-hidden="true" />
                              )}
                              <span>{yr.year}</span>
                              <span className="text-xs font-normal text-slatepro">
                                ({yr.monthsCount} {yr.monthsCount === 1 ? 'mo' : 'mos'})
                              </span>
                            </button>
                          </th>
                          <td className="py-3.5 px-4 text-right">{formatINR(yr.principal)}</td>
                          <td className="py-3.5 px-4 text-right text-amber-800">{formatINR(yr.interest)}</td>
                          <td className="py-3.5 px-4 text-right">{formatINR(yr.totalPayment)}</td>
                          <td className="py-3.5 px-4 text-right">{formatINR(yr.balance)}</td>
                          <td className="py-3.5 px-4 text-right">
                            <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold bg-navy/10 text-navy">
                              {yr.loanPaidToDate.toFixed(2)}%
                            </span>
                          </td>
                        </tr>

                        {isOpen &&
                          yr.months.map((mo) => (
                            <tr
                              key={`${yr.year}-${mo.installmentNumber}`}
                              className="bg-white text-slatepro-dark text-xs sm:text-sm"
                            >
                              <th scope="row" className="py-2.5 pl-11 pr-4 font-medium text-navy">
                                {mo.monthName} {mo.year}
                              </th>
                              <td className="py-2.5 px-4 text-right">{formatINR(mo.principal)}</td>
                              <td className="py-2.5 px-4 text-right">{formatINR(mo.interest)}</td>
                              <td className="py-2.5 px-4 text-right font-medium text-navy">
                                {formatINR(mo.totalPayment)}
                              </td>
                              <td className="py-2.5 px-4 text-right">{formatINR(mo.balance)}</td>
                              <td className="py-2.5 px-4 text-right text-xs">
                                {mo.loanPaidToDate.toFixed(2)}%
                              </td>
                            </tr>
                          ))}
                      </Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
