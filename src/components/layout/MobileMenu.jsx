'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  ChevronDown,
  ArrowRight,
} from 'lucide-react';
import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import {
  LOAN_DROPDOWN_GROUPS,
  CALCULATOR_DROPDOWN_ITEMS,
} from '@/data/navigation';
import { getWhatsAppUrl, getCallHref, hasConfiguredPhone } from '@/data/contact';
import IconMapper from '@/components/common/IconMapper';

export default function MobileMenu({ isOpen, onClose }) {
  const pathname = usePathname();
  const [loansExpanded, setLoansExpanded] = useState(true);
  const [calcsExpanded, setCalcsExpanded] = useState(false);
  const [phoneHint, setPhoneHint] = useState(false);

  // Close drawer on route change
  useEffect(() => {
    if (isOpen) {
      onClose();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Lock body scroll & handle Escape key when open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const allLoans = LOAN_DROPDOWN_GROUPS.flatMap((g) => g.items);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-[#07122B]/75 backdrop-blur-sm z-50 lg:hidden"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-[#0B1224] text-white border-l border-gold/30 z-50 shadow-2xl flex flex-col overflow-hidden lg:hidden"
          >
            {/* Subtle Ambient Navy & Gold Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-gold/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-24 -left-16 w-48 h-48 rounded-full bg-navy-light/60 blur-3xl"
            />

            {/* Top Drawer Header with Brand Logo Pill */}
            <div className="relative z-10 flex items-center justify-between px-5 py-4 border-b border-white/10 bg-[#07122B]/80">
              <Link
                href="/"
                onClick={onClose}
                className="inline-flex items-center bg-white px-3 py-1.5 rounded-xl border border-gold/40 shadow-sm"
              >
                <Image
                  src="/images/branding/awasthi-finance-logo.webp"
                  alt="AWASTHI FINANCE - Trusted Finance Partner"
                  width={220}
                  height={110}
                  className="h-9 w-auto object-contain"
                />
              </Link>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="p-2.5 rounded-xl bg-white/[0.06] text-gold border border-gold/40 hover:bg-white/[0.12] hover:border-gold transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Links */}
            <nav aria-label="Mobile Primary" className="relative z-10 flex-1 overflow-y-auto px-5 py-5 space-y-2">
              <MobileNavLink href="/" currentPath={pathname} label="Home" />
              <MobileNavLink href="/about" currentPath={pathname} label="About Us" />

              {/* Loan Services Disclosure */}
              <div className="border border-white/10 rounded-xl overflow-hidden bg-white/[0.04]">
                <button
                  type="button"
                  onClick={() => setLoansExpanded((v) => !v)}
                  aria-expanded={loansExpanded}
                  aria-controls="mobile-loans-submenu"
                  className="w-full flex items-center justify-between px-4 py-3 text-left font-semibold text-white hover:bg-white/[0.06] transition-colors"
                >
                  <span>Loan Services</span>
                  <ChevronDown
                    className={`w-4 h-4 text-gold transition-transform duration-200 ${
                      loansExpanded ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {loansExpanded && (
                  <div id="mobile-loans-submenu" className="px-3 pb-3 pt-1.5 space-y-1 border-t border-white/10">
                    <Link
                      href="/services"
                      aria-current={pathname === '/services' ? 'page' : undefined}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                        pathname === '/services'
                          ? 'bg-gold text-navy shadow-gold'
                          : 'text-gold-light hover:bg-white/[0.08]'
                      }`}
                    >
                      <span>View All Loan Services</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    {allLoans.map((item) => {
                      const active = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          aria-current={active ? 'page' : undefined}
                          className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors ${
                            active
                              ? 'bg-gold text-navy font-bold shadow-gold'
                              : 'text-slate-200 hover:bg-white/[0.08] hover:text-white'
                          }`}
                        >
                          <IconMapper
                            name={item.iconName}
                            className={`w-4 h-4 shrink-0 ${active ? 'text-navy' : 'text-gold'}`}
                          />
                          <span>{item.title}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Calculators Disclosure */}
              <div className="border border-white/10 rounded-xl overflow-hidden bg-white/[0.04]">
                <button
                  type="button"
                  onClick={() => setCalcsExpanded((v) => !v)}
                  aria-expanded={calcsExpanded}
                  aria-controls="mobile-calculators-submenu"
                  className="w-full flex items-center justify-between px-4 py-3 text-left font-semibold text-white hover:bg-white/[0.06] transition-colors"
                >
                  <span>Financial Calculators</span>
                  <ChevronDown
                    className={`w-4 h-4 text-gold transition-transform duration-200 ${
                      calcsExpanded ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {calcsExpanded && (
                  <div id="mobile-calculators-submenu" className="px-3 pb-3 pt-1.5 space-y-1 border-t border-white/10">
                    {CALCULATOR_DROPDOWN_ITEMS.map((calc) => {
                      const active = pathname === calc.href;
                      return (
                        <Link
                          key={calc.href}
                          href={calc.href}
                          aria-current={active ? 'page' : undefined}
                          className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                            active
                              ? 'bg-gold text-navy font-bold shadow-gold'
                              : 'text-slate-200 hover:bg-white/[0.08] hover:text-white'
                          }`}
                        >
                          <IconMapper
                            name={calc.iconName}
                            className={`w-4 h-4 shrink-0 ${active ? 'text-navy' : 'text-gold'}`}
                          />
                          <span>{calc.title}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              <MobileNavLink href="/partners" currentPath={pathname} label="Bank & Financial Partners" />
              <MobileNavLink href="/blog" currentPath={pathname} label="Blog" />
              <MobileNavLink href="/contact" currentPath={pathname} label="Contact Us" />
            </nav>

            {/* Drawer Footer CTAs */}
            <div className="relative z-10 p-5 border-t border-white/10 bg-[#07122B]/95 space-y-2.5">
              {phoneHint && (
                <p role="status" className="text-xs text-gold-light bg-white/[0.08] border border-gold/40 rounded-lg p-2.5">
                  Configure official phone number in <code>src/data/contact.js</code>, or connect instantly via Apply Now / WhatsApp below.
                </p>
              )}
              <Link
                href="/apply"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gold text-navy font-bold text-sm shadow-gold hover:bg-gold-light transition-colors"
              >
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={getCallHref()}
                  onClick={(e) => {
                    if (!hasConfiguredPhone()) {
                      e.preventDefault();
                      setPhoneHint(true);
                    }
                  }}
                  className="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-white/[0.06] text-white border border-gold/40 font-semibold text-xs hover:bg-white/[0.12] transition-colors"
                >
                  <FaPhoneAlt className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-[#15803D] text-white font-semibold text-xs hover:bg-[#166534] transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function MobileNavLink({ href, currentPath, label }) {
  const isActive = currentPath === href;
  return (
    <Link
      href={href}
      aria-current={isActive ? 'page' : undefined}
      className={`block px-4 py-3 rounded-xl font-semibold text-sm transition-colors ${
        isActive
          ? 'bg-gold text-navy font-bold shadow-gold'
          : 'text-slate-100 hover:bg-white/[0.07] hover:text-gold-light'
      }`}
    >
      {label}
    </Link>
  );
}
