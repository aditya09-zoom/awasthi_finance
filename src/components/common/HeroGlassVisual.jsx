'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import ImageSkeleton from '@/components/common/ImageSkeleton';
import IconMapper from '@/components/common/IconMapper';

const CARD_SLOTS = [
  { rotate: -3.5, x: '-16%', y: '0%', scale: 1, zIndex: 30, opacity: 1 },
  { rotate: 1, x: '7%', y: '1.5%', scale: 0.95, zIndex: 20, opacity: 0.92 },
  { rotate: 4.5, x: '25%', y: '3.5%', scale: 0.9, zIndex: 10, opacity: 0.84 },
];

const DEFAULT_GLOWS = ['bg-gold/25', 'bg-sky-400/25', 'bg-rose-400/20'];

/**
 * Right-column visual for `PageHeroShell`, styled directly after the homepage hero:
 * - `media`: wraps an existing page hero image inside the tilted frosted glass showcase frame.
 * - `cards`: renders an interactive fanned glassmorphic card deck matching `HeroSection`.
 */
export default function HeroGlassVisual({ media = null, cards = [] }) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  if (media?.src) {
    return (
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex items-center justify-center w-full max-w-[33rem] mx-auto py-3"
      >
        {/* Soft Ambient Glow Orbs Matching Homepage Hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2 right-6 w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-amber-500/30 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-2 left-4 w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-sky-400/25 blur-2xl"
        />

        {/* Tilted Frosted Backplate Echoing Homepage Stacked Deck */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute inset-x-4 inset-y-4 rounded-2xl bg-[#101A33]/60 border border-white/15 backdrop-blur-md rotate-[3deg] translate-x-2 translate-y-2 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.65)]"
        />

        {/* Main Glass Showcase Frame */}
        <div className="relative z-10 w-full rounded-2xl bg-[#0F182F]/80 border border-white/25 backdrop-blur-xl p-2 sm:p-2.5 shadow-[0_28px_70px_-16px_rgba(0,0,0,0.75)] -rotate-1 hover:rotate-0 transition-transform duration-300">
          <div className="rounded-xl overflow-hidden bg-navy-dark">
            <ImageSkeleton
              src={media.src}
              alt={media.alt}
              width={media.width || 1200}
              height={media.height || 750}
              priority
              sizes={media.sizes || '(max-width: 1024px) 100vw, 44vw'}
              wrapperClassName="aspect-[16/10]"
            />
          </div>
          {media.caption && (
            <div className="flex items-center justify-between gap-3 px-2.5 pt-2.5 pb-1 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-gold-light truncate">
                {media.iconName && (
                  <IconMapper name={media.iconName} className="w-3.5 h-3.5 text-gold shrink-0" />
                )}
                <span className="truncate">{media.caption}</span>
              </span>
              {media.tag && (
                <span className="px-2.5 py-0.5 rounded-full bg-white/[0.08] border border-white/15 text-[11px] font-semibold text-slate-200 shrink-0">
                  {media.tag}
                </span>
              )}
            </div>
          )}
        </div>
      </motion.div>
    );
  }

  if (!cards || cards.length === 0) return null;

  const visibleCards = cards.slice(0, 3);
  const getSlot = (idx) => {
    const relative = (idx - activeIndex + visibleCards.length) % visibleCards.length;
    return CARD_SLOTS[relative] || CARD_SLOTS[CARD_SLOTS.length - 1];
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
      animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex flex-col items-center justify-center min-w-0"
    >
      <div
        className="relative w-full max-w-[33rem] h-[20.5rem] sm:h-[22.5rem] flex items-center justify-center mx-auto"
        role="region"
        aria-roledescription="carousel"
        aria-label="Key highlights"
      >
        {/* Ambient Glow Orbs Behind Frosted Rear Cards */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[18%] right-[24%] w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-amber-500/35 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[14%] right-[8%] w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-sky-400/30 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[18%] right-[14%] w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-rose-500/20 blur-2xl"
        />

        {visibleCards.map((card, idx) => {
          const slot = getSlot(idx);
          const isFront = idx === activeIndex;
          const glowClass = card.glowClass || DEFAULT_GLOWS[idx % DEFAULT_GLOWS.length];

          return (
            <motion.article
              key={card.id || card.label || idx}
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
              className={`absolute w-[66%] sm:w-[70%] max-w-[18.5rem] sm:max-w-[19.5rem] min-h-[17.5rem] sm:min-h-[19.5rem] rounded-2xl border px-5 py-6 sm:px-7 sm:py-8 flex flex-col items-center justify-between text-center backdrop-blur-xl transition-colors ${
                isFront
                  ? 'bg-[#0F182F]/80 border-white/25 shadow-[0_28px_70px_-16px_rgba(0,0,0,0.75)]'
                  : 'bg-[#101A33]/60 border-white/15 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.65)] hover:border-gold/40'
              }`}
            >
              {!isFront && (
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View ${card.label}`}
                  className="absolute inset-0 z-10 rounded-2xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                />
              )}

              <div
                aria-hidden={!isFront || undefined}
                className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center overflow-hidden shrink-0 border-2 ${
                  isFront
                    ? 'border-white/30 bg-gradient-to-br from-navy-light to-[#1B2C52] shadow-lg'
                    : 'border-white/15 bg-navy-dark/80'
                }`}
              >
                <div aria-hidden="true" className={`absolute inset-0 ${glowClass} blur-xl`} />
                <IconMapper
                  name={card.iconName || 'ShieldCheck'}
                  className={`relative w-7 h-7 sm:w-8 sm:h-8 transition-all duration-300 ${
                    isFront ? 'text-gold opacity-100' : 'text-slate-200/70 blur-[1px]'
                  }`}
                />
              </div>

              <p
                aria-hidden={!isFront || undefined}
                className={`mt-4 text-[0.8125rem] sm:text-[0.9rem] italic leading-relaxed transition-opacity duration-300 ${
                  isFront ? 'text-slate-200/95' : 'text-slate-300/60'
                }`}
              >
                {card.quote}
              </p>

              <p
                aria-hidden={!isFront || undefined}
                className={`mt-4 text-[0.7rem] sm:text-xs font-semibold tracking-wide transition-colors duration-300 ${
                  isFront ? 'text-gold-light' : 'text-gold-light/60'
                }`}
              >
                {card.label}
              </p>
            </motion.article>
          );
        })}
      </div>

      {visibleCards.length > 1 && (
        <div className="mt-3 flex items-center gap-2" role="group" aria-label="Select highlight card">
          {visibleCards.map((card, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={card.id || card.label || idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show card ${idx + 1}: ${card.label}`}
                aria-pressed={selected}
                className="min-h-[24px] min-w-[24px] flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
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
      )}
    </motion.div>
  );
}
