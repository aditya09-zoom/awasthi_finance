'use client';

import { useEffect, useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, ShieldCheck, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { ENQUIRY_LOAN_OPTIONS } from '@/data/services';
import {
  ENQUIRY_VALIDATION_RULES,
  formatWhatsAppEnquiryMessage,
} from '@/lib/validation';
import { getWhatsAppUrl } from '@/data/contact';
import { trackEvent } from '@/lib/analytics';

export default function ApplyModal() {
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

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
      mobileNumber: '',
      loanType: '',
      loanAmount: '',
      message: '',
    },
  });

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    const handleDocumentClick = (e) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const anchor = e.target?.closest?.('a[href]');
      if (!anchor) return;
      if (anchor.getAttribute('target') === '_blank') return;

      const rawHref = anchor.getAttribute('href') || '';
      if (!rawHref.startsWith('/apply')) return;

      e.preventDefault();

      try {
        const url = new URL(rawHref, window.location.origin);
        const loan = url.searchParams.get('loan') || '';
        const amount = url.searchParams.get('amount') || '';
        if (loan) setValue('loanType', loan);
        if (amount) setValue('loanAmount', amount);
      } catch {
        // ignore
      }

      setWhatsappUrl('');
      setIsOpen(true);
    };

    const handleCustomOpen = (e) => {
      const detail = e?.detail || {};
      if (detail.loanType) setValue('loanType', detail.loanType);
      if (detail.loanAmount) setValue('loanAmount', detail.loanAmount);
      setWhatsappUrl('');
      setIsOpen(true);
    };

    document.addEventListener('click', handleDocumentClick);
    window.addEventListener('awasthi:open-apply-modal', handleCustomOpen);

    return () => {
      document.removeEventListener('click', handleDocumentClick);
      window.removeEventListener('awasthi:open-apply-modal', handleCustomOpen);
    };
  }, [setValue]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeModal();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeModal]);

  const onSubmit = async (values) => {
    setWhatsappUrl('');
    await new Promise((resolve) => setTimeout(resolve, 250));

    const formatted = formatWhatsAppEnquiryMessage({
      ...values,
      email: '',
    });
    const url = getWhatsAppUrl(formatted);
    setWhatsappUrl(url);
    trackEvent('apply_modal_submit', { loan_type: values.loanType || 'unspecified' });

    if (typeof window !== 'undefined') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="apply-modal-backdrop"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-5 bg-navy/75 backdrop-blur-sm overscroll-contain"
          role="dialog"
          aria-modal="true"
          aria-labelledby="apply-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <motion.div
            key="apply-modal-sheet"
            initial={prefersReducedMotion ? false : { y: 48, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { y: 48, opacity: 0 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="relative w-full sm:max-w-lg max-h-[90dvh] sm:max-h-[92vh] overflow-y-auto overscroll-contain rounded-t-3xl sm:rounded-3xl bg-white shadow-elevated border-t-2 sm:border border-gold/40"
          >
            <div className="sticky top-0 z-10 bg-navy px-4 sm:px-6 pt-2.5 pb-3.5 sm:py-4 border-b border-gold/25">
              <div
                className="sm:hidden w-10 h-1 rounded-full bg-white/30 mx-auto mb-2.5"
                aria-hidden="true"
              />
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-gold/15 border border-gold/35 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4 text-gold" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h2
                      id="apply-modal-title"
                      className="font-heading text-sm sm:text-base font-bold text-white truncate"
                    >
                      Quick Loan Enquiry
                    </h2>
                    <p className="text-[11px] text-slate-300 truncate">
                      AWASTHI FINANCE • Instant WhatsApp Consultation
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close popup form"
                  className="w-9 h-9 rounded-full bg-white/10 active:scale-95 hover:bg-gold text-white hover:text-navy transition-all flex items-center justify-center shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="px-4 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6 space-y-3.5 sm:space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                <div>
                  <label
                    htmlFor="modal-fullName"
                    className="block text-xs sm:text-sm font-semibold text-navy mb-1"
                  >
                    Full Name <span className="text-amber-700">*</span>
                  </label>
                  <input
                    id="modal-fullName"
                    type="text"
                    autoComplete="name"
                    enterKeyHint="next"
                    placeholder="Your full name"
                    {...register('fullName', ENQUIRY_VALIDATION_RULES.fullName)}
                    className={`w-full min-h-[46px] rounded-xl border px-3.5 py-2.5 text-base sm:text-sm text-navy bg-surface focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.fullName
                        ? 'border-red-500 focus:ring-red-200'
                        : 'border-slate-200 focus:border-gold focus:ring-gold/30'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName.message}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="modal-mobile"
                    className="block text-xs sm:text-sm font-semibold text-navy mb-1"
                  >
                    Mobile Number <span className="text-amber-700">*</span>
                  </label>
                  <input
                    id="modal-mobile"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    enterKeyHint="next"
                    placeholder="10-digit mobile number"
                    {...register('mobileNumber', ENQUIRY_VALIDATION_RULES.mobileNumber)}
                    className={`w-full min-h-[46px] rounded-xl border px-3.5 py-2.5 text-base sm:text-sm text-navy bg-surface focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.mobileNumber
                        ? 'border-red-500 focus:ring-red-200'
                        : 'border-slate-200 focus:border-gold focus:ring-gold/30'
                    }`}
                  />
                  {errors.mobileNumber && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.mobileNumber.message}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                <div>
                  <label
                    htmlFor="modal-loanType"
                    className="block text-xs sm:text-sm font-semibold text-navy mb-1"
                  >
                    Loan Type <span className="text-amber-700">*</span>
                  </label>
                  <select
                    id="modal-loanType"
                    {...register('loanType', ENQUIRY_VALIDATION_RULES.loanType)}
                    className={`w-full min-h-[46px] rounded-xl border px-3.5 py-2.5 text-base sm:text-sm text-navy bg-surface focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.loanType
                        ? 'border-red-500 focus:ring-red-200'
                        : 'border-slate-200 focus:border-gold focus:ring-gold/30'
                    }`}
                  >
                    <option value="">Select loan type</option>
                    {ENQUIRY_LOAN_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.loanType && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.loanType.message}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="modal-loanAmount"
                    className="block text-xs sm:text-sm font-semibold text-navy mb-1"
                  >
                    Loan Amount (₹)
                  </label>
                  <input
                    id="modal-loanAmount"
                    type="text"
                    inputMode="numeric"
                    enterKeyHint="next"
                    placeholder="e.g. 500000"
                    {...register('loanAmount', ENQUIRY_VALIDATION_RULES.loanAmount)}
                    className={`w-full min-h-[46px] rounded-xl border px-3.5 py-2.5 text-base sm:text-sm text-navy bg-surface focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.loanAmount
                        ? 'border-red-500 focus:ring-red-200'
                        : 'border-slate-200 focus:border-gold focus:ring-gold/30'
                    }`}
                  />
                  {errors.loanAmount && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.loanAmount.message}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="modal-message"
                  className="block text-xs sm:text-sm font-semibold text-navy mb-1"
                >
                  Brief Requirement (Optional)
                </label>
                <textarea
                  id="modal-message"
                  rows={2}
                  enterKeyHint="done"
                  placeholder="City, employment type, or any question..."
                  {...register('message')}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-base sm:text-sm text-navy bg-surface focus:bg-white focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30 resize-none"
                />
              </div>

              {whatsappUrl && (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 flex items-center justify-between gap-3 text-xs text-emerald-900">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                    <span>Enquiry ready! If WhatsApp didn’t open, click here:</span>
                  </div>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold underline shrink-0"
                  >
                    Open WhatsApp
                  </a>
                </div>
              )}

              <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    reset();
                    setWhatsappUrl('');
                    closeModal();
                  }}
                  className="w-full sm:w-auto min-h-[46px] px-4 py-2.5 rounded-xl text-sm font-semibold text-slatepro hover:text-navy border border-slate-200 hover:bg-slate-50 active:scale-[0.99] transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gold hover:bg-gold-light text-navy font-bold text-sm shadow-gold active:scale-[0.99] transition-all disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>Submit on WhatsApp</span>
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
