'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

/**
 * Accessible FAQ Accordion (Modern Web Guidance compliant: Heading wraps <button aria-expanded>)
 */
export default function FAQAccordion({ items = [], headingLevel = 'h3' }) {
  const [openId, setOpenId] = useState(items[0]?.id || items[0]?.question || null);
  const prefersReducedMotion = useReducedMotion();
  const HeadingTag = headingLevel;

  return (
    <div className="space-y-3.5 max-w-3xl mx-auto">
      {items.map((faq, idx) => {
        const itemKey = faq.id || `faq-idx-${idx}`;
        const panelId = `faq-panel-${idx}`;
        const btnId = `faq-btn-${idx}`;
        const isOpen = openId === itemKey;

        return (
          <div
            key={itemKey}
            className={`rounded-2xl border transition-all duration-200 overflow-hidden bg-white ${
              isOpen
                ? 'border-gold shadow-card'
                : 'border-slate-200/90 hover:border-navy/30'
            }`}
          >
            <HeadingTag className="m-0">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : itemKey)}
                className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left font-heading font-bold text-sm sm:text-base text-navy hover:bg-surface/60 transition-colors"
              >
                <span>{faq.question}</span>
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    isOpen ? 'bg-navy text-gold' : 'bg-slate-100 text-navy'
                  }`}
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </span>
              </button>
            </HeadingTag>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                >
                  <div className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-base text-slatepro leading-relaxed border-t border-slate-100">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
