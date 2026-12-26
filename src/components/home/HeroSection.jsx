'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  Calculator,
  FileCheck2,
  ShieldCheck,
  Loader2,
} from 'lucide-react';
import {
  VERIFIED_TESTIMONIALS,
  CLIENT_EXPERIENCE_COMMITMENTS,
} from '@/data/testimonials';
import TextType from '@/components/common/TextType';
import SplashCursor from '@/components/common/SplashCursor';
import { HERO_TYPING_PHRASES } from '@/data/heroTypingPhrases';

const COMMITMENT_META = [
  {
    Icon: Calculator,
    shortQuote:
      '“Every consultation begins with realistic EMI and overdraft cash-flow modeling so you understand principal, interest, and tenure commitments upfront.”',
    attribution: 'Commitment 01 — Repayment Clarity First',
    glowClass: 'bg-gold/25',
  },
  {
    Icon: FileCheck2,
    shortQuote:
      '“We guide salaried professionals, families, and MSMEs in organizing complete KYC, financial, and collateral records before lender submission.”',
    attribution: 'Commitment 02 — Documentation Readiness',
    glowClass: 'bg-sky-400/25',
  },
  {
    Icon: ShieldCheck,
    shortQuote:
      '“No unverified rate claims or guaranteed-approval promises. All credit terms and lender requirements are explained with honest professionalism.”',
    attribution: 'Commitment 03 — Ethical Advisory',
    glowClass: 'bg-rose-400/20',
  },
];

const CARD_POSITIONS = [
  {
    // Front card
    rotate: -4,
    x: '-18%',
    y: '0%',
    scale: 1,
    zIndex: 30,
    opacity: 1,
  },
  {
    // Middle card
    rotate: 0.5,
    x: '7%',
    y: '1.5%',
    scale: 0.96,
    zIndex: 20,
    opacity: 0.92,
  },
  {
    // Back card
    rotate: 4.5,
    x: '27%',
    y: '3.5%',
    scale: 0.92,
    zIndex: 10,
    opacity: 0.85,
  },
];

function buildHeroCards() {
  if (VERIFIED_TESTIMONIALS.length > 0) {
    return VERIFIED_TESTIMONIALS.slice(0, 3).map((item, idx) => ({
      id: item.id,
      quote: `“${item.quote}”`,
      attribution: `${item.name} — ${item.role}${item.loanCategory ? ` • ${item.loanCategory}` : ''}`,
      avatar: item.avatar || null,
      Icon: COMMITMENT_META[idx % COMMITMENT_META.length].Icon,
      glowClass: COMMITMENT_META[idx % COMMITMENT_META.length].glowClass,
    }));
  }

  return CLIENT_EXPERIENCE_COMMITMENTS.slice(0, 3).map((item, idx) => {
    const meta = COMMITMENT_META[idx % COMMITMENT_META.length];
    return {
      id: item.id,
      quote: meta.shortQuote,
      attribution: meta.attribution,
      avatar: null,
      Icon: meta.Icon,
      glowClass: meta.glowClass,
    };
  });
}

export default function HeroSection() {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef(null);
  const [contactValue, setContactValue] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const cards = buildHeroCards();

  const handleQuickStart = (e) => {
    e.preventDefault();
    const trimmed = contactValue.trim();

    if (!trimmed) {
      setErrorMsg('Please enter your email address or 10-digit mobile number.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const digitsOnly = trimmed.replace(/[\s\-+()]/g, '');
    const normalizedMobile =
      digitsOnly.startsWith('91') && digitsOnly.length === 12
        ? digitsOnly.slice(2)
        : digitsOnly;
    const isIndianMobile = /^[6-9]\d{9}$/.test(normalizedMobile);
    const isEmail = emailRegex.test(trimmed);

    if (!isEmail && !isIndianMobile) {
      setErrorMsg('Enter a valid email address or 10-digit Indian mobile number.');
      return;
    }

    setErrorMsg('');
    setSubmitting(true);

    const param = isEmail
      ? `email=${encodeURIComponent(trimmed)}`
      : `mobile=${encodeURIComponent(normalizedMobile)}`;
    router.push(`/apply?${param}`);
  };

  const getSlotForCard = (cardIdx) => {
    const relative = (cardIdx - activeIndex + cards.length) % cards.length;
    return CARD_POSITIONS[relative] || CARD_POSITIONS[2];
  };

  return (
    <section
      ref={heroRef}
      aria-label="AWASTHI FINANCE Hero"
      className="relative bg-[#0B1224] text-white border-b border-white/10 overflow-hidden py-16 sm:py-20 lg:py-24"
    >
      {/* Dedicated Hero Background Layer (Ambient Glows + Contained Fluid Cursor) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -top-32 right-[18%] w-[26rem] h-[26rem] rounded-full bg-navy-light/55 blur-3xl" />
        <div className="absolute -bottom-28 -left-20 w-[22rem] h-[22rem] rounded-full bg-gold/10 blur-3xl" />
        <SplashCursor
          rainbow={false}
          size={1}
          force={1}
          swirl={3}
          trail={1}
          clickSplash
          colorSpeed={1}
          intensity={1}
          momentum={1}
          shading={1}
          glow={0}
          quality="high"
          intro
          contained
          containerRef={heroRef}
        />
      </div>

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-center">
          {/* Left Column: Bold Stacked Display Headline + Supporting Copy + Inline Form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6 text-left min-w-0"
          >
            <h1 className="font-heading font-black tracking-[-0.03em] leading-[1.06] text-white text-[clamp(2.25rem,4.6vw,3.95rem)] [text-wrap:balance]">
              <span className="block text-white">AWASTHI FINANCE</span>
              <TextType
                text={HERO_TYPING_PHRASES.home}
                typingSpeed={75}
                pauseDuration={1500}
                deletingSpeed={50}
                deleteMode="backspace"
                typeEffect="none"
                mistakes={0}
                cursorStyle="underscore"
                cursorGlide
                showCursor
                cursorColor="#D4AF37"
                prefixColor="currentColor"
                cursorBlinkDuration={0.5}
                cursorCharacter="_"
                prefix=""
                className="block text-gold mt-1.5"
              />
            </h1>

            <p className="text-base sm:text-[1.0625rem] text-slate-300/90 leading-relaxed max-w-[46ch] [text-wrap:pretty]">
              …and we’re here to help you navigate it. Explore structured Personal, Home, Business, and Vehicle loan options with transparent EMI planning and clear documentation guidance.
            </p>

            <form
              onSubmit={handleQuickStart}
              noValidate
              className="pt-2 max-w-[30rem] space-y-2.5"
            >
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <label htmlFor="hero-contact-input" className="sr-only">
                  Enter your email or mobile number
                </label>
                <input
                  id="hero-contact-input"
                  type="text"
                  inputMode="email"
                  autoComplete="email"
                  value={contactValue}
                  onChange={(e) => {
                    setContactValue(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="Enter your email or mobile"
                  aria-invalid={Boolean(errorMsg)}
                  aria-describedby={errorMsg ? 'hero-contact-error' : undefined}
                  className={`flex-1 min-w-0 min-h-[48px] px-4 py-3 rounded-lg bg-white/[0.06] text-sm text-white placeholder:text-slate-400 border transition-colors ${
                    errorMsg
                      ? 'border-red-400 focus:border-red-300'
                      : 'border-white/15 focus:border-gold'
                  } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70`}
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-lg bg-gold hover:bg-gold-light text-navy text-sm font-bold whitespace-nowrap shadow-gold transition-colors active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed shrink-0"
                >
                  {submitting && (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  )}
                  <span>Start enquiry</span>
                </button>
              </div>

              {errorMsg && (
                <p
                  id="hero-contact-error"
                  role="alert"
                  className="text-xs font-medium text-red-300 flex items-center gap-1.5"
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </p>
              )}
            </form>
          </motion.div>

          {/* Right Column: Interactive Fanned Glassmorphic Card Deck */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative flex flex-col items-center justify-center min-w-0"
          >
            <div
              className="relative w-full max-w-[35rem] h-[23.5rem] sm:h-[26.5rem] lg:h-[28.5rem] flex items-center justify-center mx-auto"
              role="region"
              aria-roledescription="carousel"
              aria-label={
                VERIFIED_TESTIMONIALS.length > 0
                  ? 'Verified client testimonials'
                  : 'Client experience commitments'
              }
            >
              {/* Soft Ambient Color Orbs Behind the Frosted Rear Cards */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[18%] right-[24%] w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-amber-500/35 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[16%] right-[8%] w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-sky-400/30 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[22%] right-[14%] w-32 h-32 rounded-full bg-rose-500/20 blur-2xl"
              />

              {cards.map((card, idx) => {
                const slot = getSlotForCard(idx);
                const isFront = idx === activeIndex;
                const CardIcon = card.Icon;

                return (
                  <motion.article
                    key={card.id}
                    initial={false}
                    animate={{
                      rotate: prefersReducedMotion ? 0 : slot.rotate,
                      x: slot.x,
                      y: slot.y,
                      scale: slot.scale,
                      opacity: slot.opacity,
                    }}
                    whileHover={
                      !prefersReducedMotion && !isFront
                        ? { y: '-2%', scale: slot.scale + 0.02 }
                        : undefined
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 240, damping: 24 }
                    }
                    style={{ zIndex: slot.zIndex }}
                    className={`absolute w-[66%] sm:w-[70%] max-w-[19.5rem] sm:max-w-[20.5rem] min-h-[20.5rem] sm:min-h-[24rem] rounded-2xl border px-5 py-7 sm:px-7 sm:py-10 flex flex-col items-center justify-between text-center backdrop-blur-xl transition-colors ${
                      isFront
                        ? 'bg-[#0F182F]/80 border-white/25 shadow-[0_28px_70px_-16px_rgba(0,0,0,0.75)]'
                        : 'bg-[#101A33]/60 border-white/15 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.65)] hover:border-gold/40'
                    }`}
                  >
                    {/* Make background cards clickable to bring forward */}
                    {!isFront && (
                      <button
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`View ${card.attribution}`}
                        className="absolute inset-0 z-10 rounded-2xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                      />
                    )}

                    {/* Circular Avatar / Medallion */}
                    <div
                      aria-hidden={!isFront || undefined}
                      className={`relative w-20 h-20 sm:w-28 sm:h-28 rounded-full flex items-center justify-center overflow-hidden shrink-0 border-2 ${
                        isFront
                          ? 'border-white/30 bg-gradient-to-br from-navy-light to-[#1B2C52] shadow-lg'
                          : 'border-white/15 bg-navy-dark/80'
                      }`}
                    >
                      {card.avatar ? (
                        <Image
                          src={card.avatar}
                          alt={isFront ? card.attribution : ''}
                          width={160}
                          height={160}
                          priority={isFront}
                          className={`w-full h-full object-cover transition-all duration-300 ${
                            isFront ? 'blur-0 scale-100' : 'blur-[6px] scale-105 opacity-75'
                          }`}
                        />
                      ) : (
                        <>
                          <div
                            aria-hidden="true"
                            className={`absolute inset-0 ${card.glowClass} blur-xl`}
                          />
                          <CardIcon
                            className={`relative w-9 h-9 sm:w-11 sm:h-11 transition-all duration-300 ${
                              isFront
                                ? 'text-gold opacity-100'
                                : 'text-slate-200/70 blur-[1px]'
                            }`}
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </div>

                    {/* Quote */}
                    <p
                      aria-hidden={!isFront || undefined}
                      className={`mt-5 sm:mt-6 text-[0.8125rem] sm:text-[0.95rem] italic leading-relaxed transition-opacity duration-300 ${
                        isFront ? 'text-slate-200/95' : 'text-slate-300/65'
                      }`}
                    >
                      {card.quote}
                    </p>

                    {/* Attribution Line */}
                    <p
                      aria-hidden={!isFront || undefined}
                      className={`mt-5 sm:mt-6 text-[0.7rem] sm:text-[0.8125rem] font-semibold tracking-wide transition-colors duration-300 ${
                        isFront ? 'text-gold-light' : 'text-gold-light/60'
                      }`}
                    >
                      {card.attribution}
                    </p>
                  </motion.article>
                );
              })}
            </div>

            {/* Subtle Accessible Card Switcher Dots */}
            <div className="mt-4 flex items-center gap-2" role="group" aria-label="Select card">
              {cards.map((card, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show card ${idx + 1}: ${card.attribution}`}
                    aria-pressed={selected}
                    className={`min-h-[24px] min-w-[24px] flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold`}
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-200 ${
                        selected ? 'w-6 bg-gold' : 'w-1.5 bg-white/30 hover:bg-white/55'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
