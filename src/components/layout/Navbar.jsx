'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  Menu,
  ArrowRight,
} from 'lucide-react';
import { FaPhoneAlt } from 'react-icons/fa';
import {
  MAIN_NAV_LINKS,
  LOAN_DROPDOWN_GROUPS,
  CALCULATOR_DROPDOWN_ITEMS,
} from '@/data/navigation';
import IconMapper from '@/components/common/IconMapper';
import MobileMenu from '@/components/layout/MobileMenu';

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // 'loans' | 'calculators' | null
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close dropdown on route change or Escape / outside click
  useEffect(() => {
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') setOpenDropdown(null);
    };
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const isLoanRoute = LOAN_DROPDOWN_GROUPS.some((group) =>
    group.items.some((i) => i.href === pathname)
  ) || pathname === '/services';

  const isCalculatorRoute = CALCULATOR_DROPDOWN_ITEMS.some((i) => i.href === pathname);

  return (
    <>
      <header
        ref={navRef}
        className={`sticky top-0 z-40 w-full transition-all duration-200 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-card border-b border-slate-200/80'
            : 'bg-white border-b border-slate-200/60'
        }`}
      >
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Left: Brand Logo */}
            <Link
              href="/"
              className="inline-flex items-center shrink-0 py-1"
              aria-label="AWASTHI FINANCE Home"
            >
              <Image
                src="/images/branding/awasthi-finance-logo.webp"
                alt="AWASTHI FINANCE - Trusted Finance Partner"
                width={260}
                height={130}
                priority
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </Link>

            {/* Center: Desktop Primary Navigation */}
            <nav aria-label="Primary" className="hidden lg:flex items-center gap-1 xl:gap-2">
              {MAIN_NAV_LINKS.map((item) => {
                if (item.hasMegaDropdown) {
                  const isOpen = openDropdown === 'loans';
                  return (
                    <div
                      key={item.label}
                      className="relative"
                      onMouseEnter={() => setOpenDropdown('loans')}
                      onMouseLeave={() => setOpenDropdown(null)}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenDropdown(isOpen ? null : 'loans')}
                        aria-expanded={isOpen}
                        aria-controls="desktop-loans-dropdown"
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                          isLoanRoute
                            ? 'text-navy bg-gold-muted border-b-2 border-gold'
                            : 'text-navy hover:text-navy hover:bg-slate-100'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-gold-dark transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            id="desktop-loans-dropdown"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 6 }}
                            transition={{ duration: 0.18, ease: 'easeOut' }}
                            className="absolute left-1/2 -translate-x-1/2 pt-3 w-[760px] z-50"
                          >
                            <div className="bg-white rounded-2xl shadow-card-hover border border-slate-200 p-6">
                              <div className="grid grid-cols-3 gap-6">
                                {LOAN_DROPDOWN_GROUPS.map((group) => (
                                  <div key={group.groupTitle}>
                                    <p className="text-xs font-bold uppercase tracking-wider text-slatepro mb-3 pb-1.5 border-b border-slate-100">
                                      {group.groupTitle}
                                    </p>
                                    <ul className="space-y-1.5" role="list">
                                      {group.items.map((loan) => {
                                        const active = pathname === loan.href;
                                        return (
                                          <li key={loan.href}>
                                            <Link
                                              href={loan.href}
                                              aria-current={active ? 'page' : undefined}
                                              className={`group flex items-start gap-3 p-2.5 rounded-xl transition-colors ${
                                                active
                                                  ? 'bg-navy text-white'
                                                  : 'hover:bg-gold-muted text-navy'
                                              }`}
                                            >
                                              <span
                                                className={`mt-0.5 p-2 rounded-lg shrink-0 ${
                                                  active
                                                    ? 'bg-gold text-navy'
                                                    : 'bg-navy/5 text-navy group-hover:bg-gold group-hover:text-navy'
                                                } transition-colors`}
                                              >
                                                <IconMapper name={loan.iconName} className="w-4 h-4" />
                                              </span>
                                              <span>
                                                <span className="block text-sm font-semibold leading-snug">
                                                  {loan.title}
                                                </span>
                                                <span
                                                  className={`block text-xs mt-0.5 leading-snug ${
                                                    active ? 'text-slate-200' : 'text-slatepro'
                                                  }`}
                                                >
                                                  {loan.shortDesc}
                                                </span>
                                              </span>
                                            </Link>
                                          </li>
                                        );
                                      })}
                                    </ul>
                                  </div>
                                ))}
                              </div>

                              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between bg-surface -mx-6 -mb-6 px-6 py-3.5 rounded-b-2xl">
                                <p className="text-xs text-slatepro">
                                  Explore all structured retail, MSME, property, and securities financing guides.
                                </p>
                                <Link
                                  href="/services"
                                  className="inline-flex items-center gap-1.5 text-xs font-bold text-navy hover:text-gold-dark transition-colors"
                                >
                                  <span>View Complete Loan Directory</span>
                                  <ArrowRight className="w-3.5 h-3.5 text-gold-dark" aria-hidden="true" />
                                </Link>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                if (item.hasCalculatorDropdown) {
                  const isOpen = openDropdown === 'calculators';
                  return (
                    <div
                      key={item.label}
                      className="relative"
                      onMouseEnter={() => setOpenDropdown('calculators')}
                      onMouseLeave={() => setOpenDropdown(null)}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenDropdown(isOpen ? null : 'calculators')}
                        aria-expanded={isOpen}
                        aria-controls="desktop-calculators-dropdown"
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                          isCalculatorRoute
                            ? 'text-navy bg-gold-muted border-b-2 border-gold'
                            : 'text-navy hover:bg-slate-100'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-gold-dark transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            id="desktop-calculators-dropdown"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 6 }}
                            transition={{ duration: 0.18, ease: 'easeOut' }}
                            className="absolute left-0 pt-3 w-80 z-50"
                          >
                            <div className="bg-white rounded-2xl shadow-card-hover border border-slate-200 p-3 space-y-1">
                              {CALCULATOR_DROPDOWN_ITEMS.map((calc) => {
                                const active = pathname === calc.href;
                                return (
                                  <Link
                                    key={calc.href}
                                    href={calc.href}
                                    aria-current={active ? 'page' : undefined}
                                    className={`group flex items-start gap-3 p-3 rounded-xl transition-colors ${
                                      active
                                        ? 'bg-navy text-white'
                                        : 'hover:bg-gold-muted text-navy'
                                    }`}
                                  >
                                    <span
                                      className={`mt-0.5 p-2 rounded-lg shrink-0 ${
                                        active
                                          ? 'bg-gold text-navy'
                                          : 'bg-navy/5 text-navy group-hover:bg-gold'
                                      }`}
                                    >
                                      <IconMapper name={calc.iconName} className="w-4 h-4" />
                                    </span>
                                    <span>
                                      <span className="block text-sm font-semibold">
                                        {calc.title}
                                      </span>
                                      <span
                                        className={`block text-xs mt-0.5 leading-snug ${
                                          active ? 'text-slate-200' : 'text-slatepro'
                                        }`}
                                      >
                                        {calc.shortDesc}
                                      </span>
                                    </span>
                                  </Link>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                const active =
                  pathname === item.href ||
                  (item.href !== '/' && pathname.startsWith(item.href));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      active
                        ? 'text-navy bg-gold-muted border-b-2 border-gold'
                        : 'text-navy hover:bg-slate-100'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Contact & Apply CTAs + Mobile Hamburger */}
            <div className="flex items-center gap-2.5">
              <Link
                href="/contact"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-navy border border-navy/20 hover:border-gold hover:bg-gold-muted transition-colors"
              >
                <FaPhoneAlt className="w-3.5 h-3.5 text-gold-dark" aria-hidden="true" />
                <span>Contact Us</span>
              </Link>
              <Link
                href="/apply"
                className="hidden md:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-bold bg-gold text-navy shadow-gold hover:bg-gold-light transition-all"
              >
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-xl bg-navy text-gold border border-gold/50 hover:bg-navy-light hover:border-gold shadow-card transition-all min-w-[44px] min-h-[44px]"
              >
                <Menu className="w-6 h-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
