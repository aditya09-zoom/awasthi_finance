'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import Button from '@/components/common/Button';
import Reveal from '@/components/common/Reveal';
import { getWhatsAppUrl, getCallHref, hasConfiguredPhone } from '@/data/contact';

export default function ContactCTAClient() {
  const [phoneNotice, setPhoneNotice] = useState(false);

  return (
    <section className="py-14 sm:py-20 bg-white border-t border-slate-200/70">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative rounded-3xl bg-navy text-white px-5 py-10 sm:px-12 sm:py-16 shadow-card-hover border-2 border-gold/40 overflow-hidden text-center">
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-gold/15 blur-3xl pointer-events-none"
            />
            <div className="max-w-2xl mx-auto relative z-10 space-y-5">
              <span className="inline-block px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-gold/20 text-gold-light border border-gold/40">
                Ready When You Are
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight">
                Discuss Your Loan Requirement With AWASTHI FINANCE
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Whether you are planning a home purchase, scaling business working capital, or comparing monthly EMIs, connect with our advisory desk for clear, structured guidance.
              </p>

              <div className="pt-3 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3.5">
                <Button href="/apply" variant="gold" size="lg" className="w-full sm:w-auto">
                  <span>Apply Now</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
                <Button
                  href={getWhatsAppUrl()}
                  external
                  variant="whatsapp"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <FaWhatsapp className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </Button>
                <Button
                  href={getCallHref()}
                  external
                  onClick={(e) => {
                    if (!hasConfiguredPhone()) {
                      e.preventDefault();
                      setPhoneNotice((v) => !v);
                    }
                  }}
                  variant="outlineLight"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <FaPhoneAlt className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                  <span>Call Now</span>
                </Button>
              </div>

              {phoneNotice && !hasConfiguredPhone() && (
                <p
                  role="status"
                  aria-live="polite"
                  className="text-xs text-gold-light bg-white/10 border border-gold/30 rounded-xl px-4 py-2.5 inline-block"
                >
                  Configure official business phone number in <code>src/data/contact.js</code>, or reach us right away via{' '}
                  <Link href="/contact" className="underline font-semibold text-gold">
                    Contact Form
                  </Link>{' '}
                  or WhatsApp.
                </p>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
