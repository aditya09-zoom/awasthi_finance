'use client';

import { useState } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { getWhatsAppUrl, getCallHref, hasConfiguredPhone } from '@/data/contact';
import { openApplyModal } from '@/lib/applyModal';

export default function StickyBottomBar() {
  const [showPhoneToast, setShowPhoneToast] = useState(false);

  return (
    <div className="md:hidden fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] inset-x-3 z-40 max-w-md mx-auto bg-navy/95 backdrop-blur-md border border-gold/55 rounded-full shadow-[0_10px_28px_rgba(11,27,63,0.35)]">
      {showPhoneToast && (
        <div
          role="status"
          aria-live="polite"
          className="px-4 py-2 bg-navy-dark text-white text-xs flex items-center justify-between gap-2 rounded-t-2xl border-b border-white/10"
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
        className="grid grid-cols-3 gap-2 p-1.5"
      >
        <a
          href={getCallHref()}
          aria-label="Call Now"
          onClick={(e) => {
            if (!hasConfiguredPhone()) {
              e.preventDefault();
              setShowPhoneToast(true);
            }
          }}
          className="flex items-center justify-center min-h-[44px] px-3 py-2 rounded-full bg-navy-light text-white border border-white/20 font-semibold text-xs active:scale-95 transition-transform"
        >
          <span>Call</span>
        </a>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="flex items-center justify-center min-h-[44px] px-3 py-2 rounded-full bg-[#15803D] text-white border border-white/20 font-semibold text-xs active:scale-95 transition-transform"
        >
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => openApplyModal()}
          aria-label="Apply Now"
          className="flex items-center justify-center min-h-[44px] px-3 py-2 rounded-full bg-gold text-navy font-bold text-xs shadow-gold active:scale-95 transition-transform"
        >
          <span>Apply Now</span>
        </button>
      </nav>
    </div>
  );
}
