'use client';

import { useState, useMemo } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import {
  RotateCcw,
  Plus,
  Trash2,
  AlertCircle,
  Info,
  ArrowRight,
  Calendar,
} from 'lucide-react';
import {
  calculateOverdraft,
  OVERDRAFT_DEFAULTS,
  OVERDRAFT_SCENARIOS,
} from '@/lib/overdraftCalculator';
import { MONTHS_LIST } from '@/lib/emiCalculator';
import { formatINR, formatCompactINR } from '@/lib/formatters';
import Button from '@/components/common/Button';

export default function OverdraftCalculator() {
  const [initialDate] = useState(() => {
    const d = new Date();
    return {
      month: d.getMonth(),
      year: d.getFullYear(),
      day: d.getDate() <= 28 ? d.getDate() : 1,
    };
  });
  const [limitInput, setLimitInput] = useState(String(OVERDRAFT_DEFAULTS.overdraftLimit));
  const [utilizedInput, setUtilizedInput] = useState(String(OVERDRAFT_DEFAULTS.amountUtilized));
  const [rateInput, setRateInput] = useState(String(OVERDRAFT_DEFAULTS.annualRate));
  const [durationInput, setDurationInput] = useState(String(OVERDRAFT_DEFAULTS.duration));
  const [durationUnit, setDurationUnit] = useState('days'); // 'days' | 'months'
  const [scenario, setScenario] = useState(OVERDRAFT_DEFAULTS.scenario);
  const [startMonthIndex, setStartMonthIndex] = useState(initialDate.month);
  const [startYear, setStartYear] = useState(initialDate.year);
  const [tranches, setTranches] = useState([
    { id: 1, amount: '200000', days: '10' },
    { id: 2, amount: '350000', days: '12' },
    { id: 3, amount: '120000', days: '8' },
  ]);
  const [isResetting, setIsResetting] = useState(false);

  const yearOptions = useMemo(
    () => Array.from({ length: 5 }, (_, idx) => initialDate.year + idx),
    [initialDate.year]
  );

  // Keep utilized slider cap dynamically synced with overdraft limit (matching verified reference logic)
  const numericLimit = Math.max(100000, Number(limitInput) || 100000);

  const handleLimitChange = (nextVal) => {
    setLimitInput(nextVal);
    const nextNum = Number(nextVal);
    const curUtilized = Number(utilizedInput);
    if (Number.isFinite(nextNum) && nextNum > 0 && curUtilized > nextNum) {
      setUtilizedInput(String(nextNum));
    }
  };

  const handleDurationUnitToggle = (nextUnit) => {
    if (nextUnit === durationUnit) return;
    const cur = Number(durationInput);
    if (Number.isFinite(cur) && cur > 0) {
      if (nextUnit === 'months') {
        setDurationInput(String(Math.max(1, Math.min(24, Math.round(cur / 30) || 1))));
      } else {
        setDurationInput(String(Math.max(1, Math.min(365, Math.round(cur * 30)))));
      }
    }
    setDurationUnit(nextUnit);
  };

  const handleReset = () => {
    setIsResetting(true);
    setLimitInput(String(OVERDRAFT_DEFAULTS.overdraftLimit));
    setUtilizedInput(String(OVERDRAFT_DEFAULTS.amountUtilized));
    setRateInput(String(OVERDRAFT_DEFAULTS.annualRate));
    setDurationInput(String(OVERDRAFT_DEFAULTS.duration));
    setDurationUnit('days');
    setScenario(OVERDRAFT_DEFAULTS.scenario);
    setStartMonthIndex(new Date().getMonth());
    setStartYear(new Date().getFullYear());
    setTranches([
      { id: 1, amount: '200000', days: '10' },
      { id: 2, amount: '350000', days: '12' },
      { id: 3, amount: '120000', days: '8' },
    ]);
    setTimeout(() => setIsResetting(false), 220);
  };

  const result = useMemo(
    () =>
      calculateOverdraft({
        overdraftLimit: limitInput,
        amountUtilized: utilizedInput,
        annualRate: rateInput,
        duration: durationInput,
        durationUnit,
        scenario,
        tranches,
        startMonthIndex,
        startYear,
        startDay: initialDate.day,
      }),
    [
      limitInput,
      utilizedInput,
      rateInput,
      durationInput,
      durationUnit,
      scenario,
      tranches,
      startMonthIndex,
      startYear,
      initialDate.day,
    ]
  );

  const selectedScenarioMeta =
    OVERDRAFT_SCENARIOS.find((s) => s.id === scenario) || OVERDRAFT_SCENARIOS[0];

  const pieData = useMemo(() => {
    if (!result.isValid) return [];
    return [
      { name: 'Utilized Principal', value: Math.round(result.amountUtilized) },
      { name: 'Unutilized Limit (0% Interest)', value: Math.round(result.unutilizedLimit) },
    ];
  }, [result]);

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Overdraft Inputs */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-200/90 space-y-7">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <h3 className="font-heading text-lg sm:text-xl font-bold text-navy">
                Overdraft Utilization Parameters
              </h3>
              <p className="text-xs sm:text-sm text-slatepro mt-0.5">
                Daily interest accrues strictly on utilized funds across the exact days used.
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

          {/* 1. Sanctioned Overdraft Limit */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="od-limit" className="text-sm font-semibold text-navy">
                Sanctioned Overdraft Limit (₹)
              </label>
              <div className="relative w-44 sm:w-52">
                <span
                  aria-hidden="true"
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slatepro font-semibold text-sm"
                >
                  ₹
                </span>
                <input
                  id="od-limit"
                  type="number"
                  inputMode="decimal"
                  min="50000"
                  max="1000000000"
                  step="50000"
                  value={limitInput}
                  onChange={(e) => handleLimitChange(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-300 bg-surface text-right font-bold text-navy text-sm"
                />
              </div>
            </div>
            <input
              type="range"
              aria-label="Adjust sanctioned overdraft limit"
              min="100000"
              max="10000000"
              step="50000"
              value={Math.min(10000000, Math.max(100000, Number(limitInput) || 100000))}
              onChange={(e) => handleLimitChange(e.target.value)}
              className="w-full af-slider"
            />
            <div className="flex justify-between text-xs text-slatepro">
              <span>₹1 Lakh</span>
              <span className="font-medium text-navy">{formatCompactINR(limitInput)}</span>
              <span>₹1 Cr</span>
            </div>
          </div>

          {/* 2. Repayment / Utilization Pattern Selector */}
          <div className="space-y-2">
            <label htmlFor="od-scenario" className="block text-sm font-semibold text-navy">
              Applicable Utilization &amp; Repayment Scenario
            </label>
            <select
              id="od-scenario"
              value={scenario}
              onChange={(e) => setScenario(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-surface text-sm font-semibold text-navy"
            >
              {OVERDRAFT_SCENARIOS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
            <p className="text-xs text-slatepro bg-gold-muted/70 border border-gold/30 rounded-xl px-3.5 py-2">
              {selectedScenarioMeta.description}
            </p>
          </div>

          {/* Standard Single Draw Mode vs Custom Multi-Tranche Mode */}
          {scenario !== 'custom_tranches' ? (
            <>
              {/* Amount Utilized */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="od-utilized" className="text-sm font-semibold text-navy">
                    Amount Utilized (₹)
                  </label>
                  <div className="relative w-44 sm:w-52">
                    <span
                      aria-hidden="true"
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slatepro font-semibold text-sm"
                    >
                      ₹
                    </span>
                    <input
                      id="od-utilized"
                      type="number"
                      inputMode="decimal"
                      min="0"
                      max={numericLimit}
                      step="10000"
                      value={utilizedInput}
                      onChange={(e) => setUtilizedInput(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-300 bg-surface text-right font-bold text-navy text-sm"
                    />
                  </div>
                </div>
                <input
                  type="range"
                  aria-label="Adjust amount utilized slider"
                  min="0"
                  max={numericLimit}
                  step="10000"
                  value={Math.min(numericLimit, Math.max(0, Number(utilizedInput) || 0))}
                  onChange={(e) => setUtilizedInput(e.target.value)}
                  className="w-full af-slider"
                />
                <div className="flex justify-between text-xs text-slatepro">
                  <span>₹0</span>
                  <span className="font-medium text-navy">
                    Utilizing {result.isValid ? `${result.utilizationRatio}%` : '—'} of limit
                  </span>
                  <span>Max: {formatCompactINR(numericLimit)}</span>
                </div>
              </div>

              {/* Duration of Utilization */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <label htmlFor="od-duration" className="text-sm font-semibold text-navy">
                      Duration of Utilization
                    </label>
                    <div
                      role="group"
                      aria-label="Select overdraft duration unit"
                      className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200"
                    >
                      <button
                        type="button"
                        aria-pressed={durationUnit === 'days'}
                        onClick={() => handleDurationUnitToggle('days')}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                          durationUnit === 'days'
                            ? 'bg-navy text-gold'
                            : 'text-slatepro hover:text-navy'
                        }`}
                      >
                        Days
                      </button>
                      <button
                        type="button"
                        aria-pressed={durationUnit === 'months'}
                        onClick={() => handleDurationUnitToggle('months')}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                          durationUnit === 'months'
                            ? 'bg-navy text-gold'
                            : 'text-slatepro hover:text-navy'
                        }`}
                      >
                        Months
                      </button>
                    </div>
                  </div>

                  <div className="relative w-36 sm:w-44">
                    <input
                      id="od-duration"
                      type="number"
                      inputMode="numeric"
                      min="1"
                      max={durationUnit === 'days' ? '365' : '12'}
                      step="1"
                      value={durationInput}
                      onChange={(e) => setDurationInput(e.target.value)}
                      className="w-full pl-3 pr-16 py-2 rounded-xl border border-slate-300 bg-surface text-right font-bold text-navy text-sm"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slatepro font-medium text-xs"
                    >
                      {durationUnit === 'days' ? 'Days' : 'Mos'}
                    </span>
                  </div>
                </div>
                <input
                  type="range"
                  aria-label="Adjust utilization duration slider"
                  min="1"
                  max={durationUnit === 'days' ? 365 : 12}
                  step="1"
                  value={Math.min(
                    durationUnit === 'days' ? 365 : 12,
                    Math.max(1, Number(durationInput) || 1)
                  )}
                  onChange={(e) => setDurationInput(e.target.value)}
                  className="w-full af-slider"
                />
                <div className="flex justify-between text-xs text-slatepro">
                  <span>{durationUnit === 'days' ? '1 Day' : '1 Month (30d)'}</span>
                  {result.isValid && (
                    <span className="font-medium text-navy">
                      Calculated for {result.totalDays} days
                    </span>
                  )}
                  <span>{durationUnit === 'days' ? '365 Days' : '12 Months (360d)'}</span>
                </div>
              </div>
            </>
          ) : (
            /* Custom Variable Utilization Tranches Editor */
            <div className="space-y-3 bg-surface p-4 rounded-2xl border border-slate-200">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-navy">Variable Utilization Periods</p>
                <button
                  type="button"
                  onClick={() =>
                    setTranches((prev) => [
                      ...prev,
                      { id: Date.now(), amount: '150000', days: '10' },
                    ])
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-navy text-gold text-xs font-semibold hover:bg-navy-light"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add Period</span>
                </button>
              </div>
              <div className="space-y-2.5">
                {tranches.map((tranche, index) => (
                  <div
                    key={tranche.id}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center bg-white p-3 rounded-xl border border-slate-200"
                  >
                    <span className="sm:col-span-2 text-xs font-bold text-navy">
                      Slice #{index + 1}
                    </span>
                    <div className="sm:col-span-5">
                      <label
                        htmlFor={`tranche-amt-${tranche.id}`}
                        className="block text-[11px] text-slatepro mb-0.5"
                      >
                        Utilized Amount (₹)
                      </label>
                      <input
                        id={`tranche-amt-${tranche.id}`}
                        type="number"
                        min="0"
                        value={tranche.amount}
                        onChange={(e) =>
                          setTranches((prev) =>
                            prev.map((t) =>
                              t.id === tranche.id ? { ...t, amount: e.target.value } : t
                            )
                          )
                        }
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-sm font-semibold text-navy"
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <label
                        htmlFor={`tranche-days-${tranche.id}`}
                        className="block text-[11px] text-slatepro mb-0.5"
                      >
                        Days Held
                      </label>
                      <input
                        id={`tranche-days-${tranche.id}`}
                        type="number"
                        min="1"
                        max="365"
                        value={tranche.days}
                        onChange={(e) =>
                          setTranches((prev) =>
                            prev.map((t) =>
                              t.id === tranche.id ? { ...t, days: e.target.value } : t
                            )
                          )
                        }
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-sm font-semibold text-navy"
                      />
                    </div>
                    <div className="sm:col-span-1 flex justify-end pt-3 sm:pt-4">
                      {tranches.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setTranches((prev) => prev.filter((t) => t.id !== tranche.id))
                          }
                          aria-label={`Remove utilization slice ${index + 1}`}
                          className="p-1.5 text-slatepro hover:text-red-600 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. Annual Interest Rate */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="od-rate" className="text-sm font-semibold text-navy">
                Annual Interest Rate (% p.a.)
              </label>
              <div className="relative w-36 sm:w-44">
                <input
                  id="od-rate"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  max="60"
                  step="0.1"
                  value={rateInput}
                  onChange={(e) => setRateInput(e.target.value)}
                  className="w-full pl-3 pr-8 py-2 rounded-xl border border-slate-300 bg-surface text-right font-bold text-navy text-sm"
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
              aria-label="Adjust overdraft annual interest rate"
              min="6"
              max="25"
              step="0.1"
              value={Math.min(25, Math.max(6, Number(rateInput) || 12))}
              onChange={(e) => setRateInput(e.target.value)}
              className="w-full af-slider"
            />
            <div className="flex justify-between text-xs text-slatepro">
              <span>6%</span>
              <span>15%</span>
              <span>25%</span>
            </div>
          </div>

          {/* 5. Start Month / Year */}
          <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="od-start-month" className="block text-xs font-semibold text-slatepro mb-1.5">
                Utilization Start Month
              </label>
              <div className="relative">
                <Calendar
                  className="w-4 h-4 text-gold-dark absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  id="od-start-month"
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
              <label htmlFor="od-start-year" className="block text-xs font-semibold text-slatepro mb-1.5">
                Utilization Start Year
              </label>
              <select
                id="od-start-year"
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

        {/* Right: Overdraft Interest Summary & Limit Breakdown */}
        <div className="lg:col-span-5 bg-navy text-white rounded-3xl p-6 sm:p-8 shadow-card-hover border border-gold/30 space-y-6">
          <div className="text-center pb-5 border-b border-white/10">
            <p className="text-xs font-bold uppercase tracking-widest text-gold mb-2">
              Total Overdraft Interest Payable
            </p>
            <p
              aria-live="polite"
              className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight"
            >
              {result.isValid ? formatINR(result.totalInterestPayable, true) : '₹0.00'}
            </p>
            <p className="text-xs text-slate-300 mt-2">
              {result.isValid
                ? `For ${result.totalDays} days at ${result.annualRate}% p.a. (365-day year convention)`
                : 'Adjust utilization parameters to compute daily interest'}
            </p>
          </div>

          {/* Limit Utilization Donut Chart */}
          <figure aria-label="Overdraft limit utilization breakdown chart">
            <div className="h-48 w-full">
              {result.isValid ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={52}
                      outerRadius={76}
                      paddingAngle={2}
                      dataKey="value"
                      stroke="none"
                    >
                      <Cell fill="#D4AF37" />
                      <Cell fill="#1E3A8A" />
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
              ) : null}
            </div>
            <figcaption className="flex flex-wrap items-center justify-center gap-5 text-xs text-slate-200">
              <span className="inline-flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-gold" aria-hidden="true" />
                <span>Peak Utilized ({result.utilizationRatio}%)</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#1E3A8A] border border-white/30" aria-hidden="true" />
                <span>Unused Limit — ₹0 Interest</span>
              </span>
            </figcaption>
          </figure>

          {/* Key Overdraft Metrics */}
          <div className="space-y-2.5 text-sm">
            <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/5 border border-white/10">
              <span className="text-slate-300">Day-1 / Base Daily Interest</span>
              <span className="font-bold text-white">
                {formatINR(result.baseDailyInterest, true)} / day
              </span>
            </div>
            <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/5 border border-white/10">
              <span className="text-slate-300">Average Utilized Balance</span>
              <span className="font-bold text-white">
                {formatINR(result.averageUtilizedBalance)}
              </span>
            </div>
            <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/5 border border-white/10">
              <span className="text-slate-300">30-Day Constant Equivalent</span>
              <span className="font-bold text-slate-200">
                {formatINR(result.equivalentMonthlyInterest, true)}
              </span>
            </div>

            {result.interestSavedVsConstant > 0.5 && (
              <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-400/40">
                <span className="text-emerald-200 font-medium">
                  Interest Saved vs. Constant Draw
                </span>
                <span className="font-bold text-emerald-300">
                  {formatINR(result.interestSavedVsConstant, true)}
                </span>
              </div>
            )}

            <div className="flex items-center justify-between px-4 py-3.5 rounded-2xl bg-gold/15 border border-gold/40">
              <span className="font-semibold text-gold-light">
                Total Amount Payable (Principal + Interest)
              </span>
              <span className="text-base sm:text-lg font-extrabold text-white">
                {formatINR(result.totalAmountPayable, true)}
              </span>
            </div>
          </div>

          <Button
            href={`/apply?type=${encodeURIComponent('Overdraft / Working Capital Facility')}&amount=${encodeURIComponent(String(result.overdraftLimit || ''))}`}
            variant="gold"
            className="w-full"
          >
            <span>Enquire for Overdraft Facility</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>
      </div>

      {/* Transparent Calculation Assumptions Panel (Section 9 Requirement) */}
      <div className="bg-gold-muted/60 rounded-3xl p-6 sm:p-7 border border-gold/40 flex items-start gap-4">
        <Info className="w-6 h-6 text-navy shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-2 text-xs sm:text-sm text-navy">
          <h3 className="font-heading font-bold text-base text-navy">
            Overdraft Calculation Method &amp; Assumptions
          </h3>
          <ul className="list-disc pl-5 space-y-1 text-slatepro-dark" role="list">
            <li>
              <strong>Daily Interest Formula:</strong>{' '}
              <code>Daily Interest = (End-of-Day Utilized Balance × Annual Interest Rate) ÷ 365</code>.
            </li>
            <li>
              <strong>Zero Charge on Unutilized Limit:</strong> No daily interest is charged on the unutilized standby buffer (<code>Sanctioned Limit − Utilized Amount</code>).
            </li>
            <li>
              <strong>Monthly Billing Cycle Note:</strong> Most banks debit accrued daily interest at the end of each monthly billing cycle; when duration is entered in months, 1 month is modeled as 30 days. Actual lender billing may include annual renewal or commitment terms as disclosed in sanction letters.
            </li>
          </ul>
        </div>
      </div>

      {/* Daily Utilization & Cumulative Interest Chart + Day-by-Day Table */}
      {result.isValid && result.dailySchedule.length > 0 && (
        <div className="space-y-10">
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-200/90">
            <h3 className="font-heading text-xl font-bold text-navy mb-1">
              Daily Utilized Balance &amp; Cumulative Interest Curve
            </h3>
            <p className="text-sm text-slatepro mb-6">
              Track how daily principal utilization directly governs daily interest accrual across {result.totalDays} days.
            </p>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={result.dailySchedule} margin={{ top: 10, right: 16, left: 4, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="day" tickFormatter={(d) => `D${d}`} tick={{ fill: '#0B1B3F', fontSize: 12 }} />
                  <YAxis
                    tickFormatter={(v) => formatCompactINR(v)}
                    tick={{ fill: '#64748B', fontSize: 12 }}
                    width={72}
                  />
                  <Tooltip
                    formatter={(val, name) => [formatINR(val, true), name]}
                    labelFormatter={(d) => `Day ${d}`}
                    contentStyle={{
                      backgroundColor: '#0B1B3F',
                      borderColor: '#D4AF37',
                      borderRadius: '12px',
                      color: '#FFFFFF',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="balance"
                    name="Utilized Balance"
                    stroke="#0B1B3F"
                    fill="#0B1B3F"
                    fillOpacity={0.14}
                    strokeWidth={2.5}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-200/90">
            <div className="mb-5">
              <h3 id="od-schedule-caption" className="font-heading text-xl font-bold text-navy">
                Day-by-Day Overdraft Interest Schedule ({result.totalDays} Days)
              </h3>
              <p className="text-sm text-slatepro mt-1">
                Detailed daily balance, daily interest accrued, and running cumulative interest total.
              </p>
            </div>

            <div
              tabIndex={0}
              role="region"
              aria-labelledby="od-schedule-caption"
              className="af-table-region rounded-2xl border border-slate-200 max-h-[480px] overflow-auto"
            >
              <table className="w-full min-w-[600px] text-left border-collapse">
                <caption className="sr-only">
                  Daily overdraft balance and interest calculation schedule
                </caption>
                <thead className="sticky top-0 z-10 bg-navy text-white text-xs uppercase tracking-wider">
                  <tr>
                    <th scope="col" className="py-3.5 px-4 font-bold">
                      Day
                    </th>
                    <th scope="col" className="py-3.5 px-4 font-bold">
                      Date
                    </th>
                    <th scope="col" className="py-3.5 px-4 font-bold text-right">
                      Utilized Balance
                    </th>
                    <th scope="col" className="py-3.5 px-4 font-bold text-right">
                      Daily Interest
                    </th>
                    <th scope="col" className="py-3.5 px-4 font-bold text-right">
                      Cumulative Interest
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {result.dailySchedule.map((row) => (
                    <tr key={row.day} className="hover:bg-surface transition-colors">
                      <th scope="row" className="py-3 px-4 font-semibold text-navy">
                        Day {row.day}
                      </th>
                      <td className="py-3 px-4 text-slatepro">{row.date}</td>
                      <td className="py-3 px-4 text-right font-medium text-navy">
                        {formatINR(row.balance, true)}
                      </td>
                      <td className="py-3 px-4 text-right text-amber-800">
                        {formatINR(row.dailyInterest, true)}
                      </td>
                      <td className="py-3 px-4 text-right font-bold text-navy">
                        {formatINR(row.cumulativeInterest, true)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
