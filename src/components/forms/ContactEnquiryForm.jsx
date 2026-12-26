'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import Link from 'next/link';
import {
  Loader2,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { ENQUIRY_LOAN_OPTIONS } from '@/data/services';
import {
  ENQUIRY_VALIDATION_RULES,
  formatWhatsAppEnquiryMessage,
} from '@/lib/validation';
import { getWhatsAppUrl } from '@/data/contact';

/**
 * Validated Contact & Loan Enquiry Form (Section 10 & Section 14)
 * - Uses React Hook Form with strict inline validation
 * - Encodes formatted enquiry via encodeURIComponent into wa.me URL
 * - Truthfully notifies user to send the pre-filled message in WhatsApp (never claims saved/submitted prematurely)
 */
export default function ContactEnquiryForm({
  defaultLoanType = '',
  defaultLoanAmount = '',
  defaultEmail = '',
  defaultMobile = '',
  heading = 'Prepare Your Loan Enquiry',
  subheading = 'Complete the details below to open a structured, pre-filled enquiry directly in WhatsApp.',
}) {
  const [whatsappHandoffUrl, setWhatsappHandoffUrl] = useState('');

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'onTouched',
    defaultValues: {
      fullName: '',
      mobileNumber: defaultMobile || '',
      email: defaultEmail || '',
      loanType: defaultLoanType || '',
      loanAmount: defaultLoanAmount || '',
      message: '',
    },
  });

  useEffect(() => {
    if (defaultLoanType) setValue('loanType', defaultLoanType);
  }, [defaultLoanType, setValue]);

  useEffect(() => {
    if (defaultLoanAmount) setValue('loanAmount', defaultLoanAmount);
  }, [defaultLoanAmount, setValue]);

  useEffect(() => {
    if (defaultEmail) setValue('email', defaultEmail);
  }, [defaultEmail, setValue]);

  useEffect(() => {
    if (defaultMobile) setValue('mobileNumber', defaultMobile);
  }, [defaultMobile, setValue]);

  const onSubmit = async (values) => {
    setWhatsappHandoffUrl('');
    // Brief genuine preparation step for UI feedback and duplicate-click prevention
    await new Promise((resolve) => setTimeout(resolve, 350));

    const formattedMessage = formatWhatsAppEnquiryMessage(values);
    const waUrl = getWhatsAppUrl(formattedMessage);
    setWhatsappHandoffUrl(waUrl);

    if (typeof window !== 'undefined') {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-card border border-slate-200/90">
      <div className="mb-7">
        <h2 className="font-heading text-2xl font-bold text-navy">{heading}</h2>
        <p className="text-sm text-slatepro mt-1.5 leading-relaxed">{subheading}</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* 1. Full Name */}
          <div>
            <label htmlFor="enquiry-fullName" className="block text-sm font-semibold text-navy mb-1.5">
              Full Name <span className="text-amber-700">*</span>
            </label>
            <input
              id="enquiry-fullName"
              type="text"
              autoComplete="name"
              placeholder="e.g. Rohan Sharma"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'err-fullName' : undefined}
              {...register('fullName', ENQUIRY_VALIDATION_RULES.fullName)}
              className={`w-full px-4 py-3 rounded-xl border bg-surface text-sm text-navy transition-colors ${
                errors.fullName ? 'border-red-500 bg-red-50/30' : 'border-slate-300 focus:border-navy'
              }`}
            />
            {errors.fullName && (
              <p id="err-fullName" role="alert" className="mt-1.5 text-xs font-medium text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.fullName.message}</span>
              </p>
            )}
          </div>

          {/* 2. Mobile Number */}
          <div>
            <label htmlFor="enquiry-mobileNumber" className="block text-sm font-semibold text-navy mb-1.5">
              Mobile Number (10-digit India) <span className="text-amber-700">*</span>
            </label>
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slatepro border-r border-slate-300 pr-2.5"
              >
                +91
              </span>
              <input
                id="enquiry-mobileNumber"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={10}
                placeholder="98XXXXXXXX"
                aria-invalid={Boolean(errors.mobileNumber)}
                aria-describedby={errors.mobileNumber ? 'err-mobileNumber' : undefined}
                {...register('mobileNumber', ENQUIRY_VALIDATION_RULES.mobileNumber)}
                className={`w-full pl-14 pr-4 py-3 rounded-xl border bg-surface text-sm text-navy transition-colors ${
                  errors.mobileNumber ? 'border-red-500 bg-red-50/30' : 'border-slate-300 focus:border-navy'
                }`}
              />
            </div>
            {errors.mobileNumber && (
              <p id="err-mobileNumber" role="alert" className="mt-1.5 text-xs font-medium text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.mobileNumber.message}</span>
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* 3. Email Address */}
          <div>
            <label htmlFor="enquiry-email" className="block text-sm font-semibold text-navy mb-1.5">
              Email Address <span className="text-amber-700">*</span>
            </label>
            <input
              id="enquiry-email"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'err-email' : undefined}
              {...register('email', ENQUIRY_VALIDATION_RULES.email)}
              className={`w-full px-4 py-3 rounded-xl border bg-surface text-sm text-navy transition-colors ${
                errors.email ? 'border-red-500 bg-red-50/30' : 'border-slate-300 focus:border-navy'
              }`}
            />
            {errors.email && (
              <p id="err-email" role="alert" className="mt-1.5 text-xs font-medium text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.email.message}</span>
              </p>
            )}
          </div>

          {/* 4. Loan Type */}
          <div>
            <label htmlFor="enquiry-loanType" className="block text-sm font-semibold text-navy mb-1.5">
              Loan / Service Type <span className="text-amber-700">*</span>
            </label>
            <select
              id="enquiry-loanType"
              aria-invalid={Boolean(errors.loanType)}
              aria-describedby={errors.loanType ? 'err-loanType' : undefined}
              {...register('loanType', ENQUIRY_VALIDATION_RULES.loanType)}
              className={`w-full px-4 py-3 rounded-xl border bg-surface text-sm text-navy transition-colors ${
                errors.loanType ? 'border-red-500 bg-red-50/30' : 'border-slate-300 focus:border-navy'
              }`}
            >
              <option value="">Select loan category</option>
              {ENQUIRY_LOAN_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {errors.loanType && (
              <p id="err-loanType" role="alert" className="mt-1.5 text-xs font-medium text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.loanType.message}</span>
              </p>
            )}
          </div>
        </div>

        {/* 5. Required Loan Amount */}
        <div>
          <label htmlFor="enquiry-loanAmount" className="block text-sm font-semibold text-navy mb-1.5">
            Required Loan Amount (₹) <span className="text-amber-700">*</span>
          </label>
          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-slatepro"
            >
              ₹
            </span>
            <input
              id="enquiry-loanAmount"
              type="number"
              inputMode="numeric"
              min="10000"
              step="10000"
              placeholder="e.g. 500000"
              aria-invalid={Boolean(errors.loanAmount)}
              aria-describedby={errors.loanAmount ? 'err-loanAmount' : 'hint-loanAmount'}
              {...register('loanAmount', ENQUIRY_VALIDATION_RULES.loanAmount)}
              className={`w-full pl-9 pr-4 py-3 rounded-xl border bg-surface text-sm text-navy transition-colors ${
                errors.loanAmount ? 'border-red-500 bg-red-50/30' : 'border-slate-300 focus:border-navy'
              }`}
            />
          </div>
          {errors.loanAmount ? (
            <p id="err-loanAmount" role="alert" className="mt-1.5 text-xs font-medium text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.loanAmount.message}</span>
            </p>
          ) : (
            <p id="hint-loanAmount" className="mt-1 text-xs text-slatepro">
              Enter your approximate requirement in INR (minimum ₹10,000).
            </p>
          )}
        </div>

        {/* 6. Optional Message */}
        <div>
          <label htmlFor="enquiry-message" className="block text-sm font-semibold text-navy mb-1.5">
            Message / Requirement Notes (Optional)
          </label>
          <textarea
            id="enquiry-message"
            rows={3}
            placeholder="Share your preferred tenure, city, or specific question..."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'err-message' : undefined}
            {...register('message', ENQUIRY_VALIDATION_RULES.message)}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-surface text-sm text-navy focus:border-navy"
          />
          {errors.message && (
            <p id="err-message" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.message.message}
            </p>
          )}
        </div>

        {/* Privacy Notice */}
        <p className="text-xs text-slatepro leading-relaxed flex items-start gap-2">
          <ShieldCheck className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            Your details are formatted locally in your browser to pre-fill WhatsApp—nothing is stored on an external server prior to your manual send. View our{' '}
            <Link href="/privacy-policy" className="text-navy underline font-medium">
              Privacy Policy
            </Link>{' '}
            and{' '}
            <Link href="/terms-conditions" className="text-navy underline font-medium">
              Terms &amp; Conditions
            </Link>.
          </span>
        </p>

        {/* Submit to WhatsApp Button */}
        <div className="pt-1 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-gold text-navy font-bold text-sm sm:text-base shadow-gold hover:bg-gold-light disabled:opacity-65 disabled:cursor-not-allowed transition-all min-h-[50px]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                <span>Preparing WhatsApp Message…</span>
              </>
            ) : (
              <>
                <FaWhatsapp className="w-5 h-5" aria-hidden="true" />
                <span>Continue to WhatsApp With Pre-Filled Enquiry</span>
              </>
            )}
          </button>

          {whatsappHandoffUrl && (
            <button
              type="button"
              onClick={() => {
                reset();
                setWhatsappHandoffUrl('');
              }}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slatepro hover:text-navy border border-slate-200"
            >
              Clear Form
            </button>
          )}
        </div>

        {/* Honest Post-Redirect Notice (Never claims enquiry was submitted before user sends in WhatsApp!) */}
        {whatsappHandoffUrl && (
          <div
            role="status"
            aria-live="polite"
            className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-navy text-xs sm:text-sm space-y-2"
          >
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-bold text-navy">
                  Your formatted enquiry message is ready in WhatsApp
                </p>
                <p className="text-slatepro-dark mt-0.5 leading-relaxed">
                  Please review the pre-filled message in WhatsApp and press <strong>Send</strong> to deliver your enquiry to AWASTHI FINANCE. (If your browser blocked the new tab,{' '}
                  <a
                    href={whatsappHandoffUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-800 underline font-bold"
                  >
                    open WhatsApp directly here
                  </a>
                  .)
                </p>
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
