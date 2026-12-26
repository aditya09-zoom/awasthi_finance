'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import { getWhatsAppUrl, getCallHref, hasConfiguredPhone } from '@/data/contact';
import Link from 'next/link';

/**
 * Floating Contact Widget (WhatsApp + Call) on Desktop/Tablet only.
 * Hidden on mobile (< 768px) where StickyBottomBar provides quick contact actions.
 */
export default function FloatingContact() {
  const prefersReducedMotion = useReducedMotion();
  const [showPhoneNotice, setShowPhoneNotice] = useState(false);

  const handleCallClick = (e) => {
    if (!hasConfiguredPhone()) {
      e.preventDefault();
      setShowPhoneNotice(true);
    }
  };

  return (
    <aside
      aria-label="Quick contact actions"
      className="hidden md:flex fixed right-6 bottom-7 z-40 flex-col items-end gap-3"
    >
      {showPhoneNotice && (
        <div
          role="status"
          aria-live="polite"
          className="max-w-xs bg-navy text-white text-xs sm:text-sm p-3.5 rounded-xl shadow-card-hover border border-gold/40 mb-1"
        >
          <div className="flex items-start justify-between gap-2">
            <p className="leading-snug">
              Direct phone line can be configured in <code className="text-gold">src/data/contact.js</code>. Meanwhile, send your enquiry via our{' '}
              <Link
                href="/contact"
                onClick={() => setShowPhoneNotice(false)}
                className="text-gold underline font-semibold"
              >
                Contact Form
              </Link>{' '}
              or WhatsApp.
            </p>
            <button
              type="button"
              onClick={() => setShowPhoneNotice(false)}
              aria-label="Dismiss phone notice"
              className="text-slate-300 hover:text-white p-0.5"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Call Action */}
      <motion.a
        href={getCallHref()}
        onClick={handleCallClick}
        aria-label="Call AWASTHI FINANCE"
        whileHover={prefersReducedMotion ? undefined : { scale: 1.07, y: -2 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
        className="group w-14 h-14 flex items-center justify-center bg-navy text-white border-2 border-gold/70 rounded-full shadow-card-hover hover:bg-navy-light transition-colors"
      >
        <FaPhoneAlt className="w-6 h-6 text-gold shrink-0" aria-hidden="true" />
      </motion.a>

      {/* WhatsApp Action with subtle float */}
      <motion.a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with AWASTHI FINANCE on WhatsApp"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                y: [0, -4, 0],
              }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : {
                duration: 3.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }
        }
        whileHover={prefersReducedMotion ? undefined : { scale: 1.07 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
        className="w-14 h-14 flex items-center justify-center bg-[#15803D] hover:bg-[#166534] text-white border-2 border-white/80 rounded-full shadow-card-hover transition-colors"
      >
        <FaWhatsapp className="w-7 h-7 shrink-0" aria-hidden="true" />
      </motion.a>
    </aside>
  );
}
