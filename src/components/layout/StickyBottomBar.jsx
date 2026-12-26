'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FileText, X } from 'lucide-react';
import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import { getWhatsAppUrl, getCallHref, hasConfiguredPhone } from '@/data/contact';

/**
 * Mobile-Only Sticky Bottom CTA Bar (Section 12)
 * Exactly 3 equal-width buttons: 1. Call Now | 2. WhatsApp | 3. Apply Now
 */
export default function StickyBottomBar() {
  const [showPhoneToast, setShowPhoneToast] = useState(false);

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-navy border-t-2 border-gold/60 shadow-[0_-8px_24px_rgba(11,27,63,0.22)]">
      {showPhoneToast && (
        <div
          role="status"
          aria-live="polite"
          className="px-4 py-2 bg-navy-dark text-white text-xs flex items-center justify-between gap-2 border-b border-white/10"
        >
          <span>
            Set business phone in <code className="text-gold">src/data/contact.js</code> or use{' '}
            <Link href="/contact" className="text-gold underline font-semibold">
              Contact Form
            </Link>.
          </span>
          <button
            type="button"
            onClick={() => setShowPhoneToast(false)}
            aria-label="Close notice"
            className="p-1 text-slate-300 hover:text-white"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      <nav
        aria-label="Mobile quick actions"
        className="grid grid-cols-3 gap-2 px-3 pt-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))]"
      >
        {/* 1. Call Now */}
        <a
          href={getCallHref()}
          onClick={(e) => {
            if (!hasConfiguredPhone()) {
              e.preventDefault();
              setShowPhoneToast(true);
            }
          }}
          className="flex items-center justify-center gap-1.5 min-h-[44px] px-2 py-2.5 rounded-xl bg-navy-light text-white border border-white/20 font-semibold text-xs active:scale-[0.98] transition-transform"
        >
          <FaPhoneAlt className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
          <span>Call Now</span>
        </a>

        {/* 2. WhatsApp */}
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 min-h-[44px] px-2 py-2.5 rounded-xl bg-[#15803D] text-white border border-white/20 font-semibold text-xs active:scale-[0.98] transition-transform"
        >
          <FaWhatsapp className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        {/* 3. Apply Now */}
        <Link
          href="/apply"
          className="flex items-center justify-center gap-1.5 min-h-[44px] px-2 py-2.5 rounded-xl bg-gold text-navy font-bold text-xs shadow-gold active:scale-[0.98] transition-transform"
        >
          <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Apply Now</span>
        </Link>
      </nav>
    </div>
  );
}
