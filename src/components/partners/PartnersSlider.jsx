'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PARTNER_CATEGORY_ORDER } from '@/data/partners';

const TABS = ['All', ...PARTNER_CATEGORY_ORDER];

function PartnerCard({ partner }) {
  return (
    <div className="group flex flex-col items-center text-center">
      <div className="relative w-full">
        <div
          className="absolute inset-x-2.5 sm:inset-x-3 -top-1.5 sm:-top-2 h-full rounded-2xl bg-gold/20 border border-gold/30 transition-transform duration-300 md:group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-1 sm:inset-x-1.5 -top-0.5 sm:-top-1 h-full rounded-2xl bg-navy/5 border border-slate-200 transition-transform duration-300 md:group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
        <div className="relative w-full h-20 sm:h-24 md:h-28 rounded-2xl bg-white border border-slate-200/90 shadow-card md:group-hover:border-gold/60 md:group-hover:shadow-elevated transition-all duration-300 flex items-center justify-center p-3 sm:p-4">
          {partner.logo ? (
            <img
              src={partner.logo}
              alt={`${partner.name} logo`}
              loading="lazy"
              decoding="async"
              className="max-h-10 sm:max-h-12 md:max-h-14 max-w-[85%] w-auto h-auto object-contain transition-transform duration-300 md:group-hover:scale-105"
            />
          ) : (
            <div className="inline-flex items-center justify-center px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-navy text-gold font-heading text-xs sm:text-sm md:text-base font-bold tracking-wider ring-1 ring-gold/40">
              {partner.shortCode}
            </div>
          )}
        </div>
      </div>

      <p className="mt-2.5 sm:mt-3 font-heading text-[11px] sm:text-xs md:text-sm font-bold text-navy leading-snug line-clamp-2">
        {partner.name}
      </p>
      <p className="text-[10px] sm:text-[11px] text-slatepro mt-0.5">
        {partner.category}
      </p>
    </div>
  );
}

export default function PartnersSlider({ partners = [] }) {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(6);
  const [isPaused, setIsPaused] = useState(false);
  const [showAllMobile, setShowAllMobile] = useState(false);

  const filteredPartners = useMemo(() => {
    if (activeTab === 'All') return partners;
    return partners.filter((p) => p.category === activeTab);
  }, [partners, activeTab]);

  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth < 1024) {
        setCardsPerView(3);
      } else if (window.innerWidth < 1280) {
        setCardsPerView(4);
      } else {
        setCardsPerView(6);
      }
    };

    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  const totalItems = filteredPartners.length;
  const maxIndex = Math.max(0, totalItems - cardsPerView);

  useEffect(() => {
    setCurrentIndex(0);
    setShowAllMobile(false);
  }, [activeTab]);

  useEffect(() => {
    setCurrentIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  const goToPrev = useCallback(() => {
    if (maxIndex === 0) return;
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  const goToNext = useCallback(() => {
    if (maxIndex === 0) return;
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  useEffect(() => {
    if (prefersReducedMotion || isPaused || maxIndex === 0) return;
    const timer = setInterval(goToNext, 2800);
    return () => clearInterval(timer);
  }, [prefersReducedMotion, isPaused, maxIndex, goToNext]);

  if (!partners.length) return null;

  const slideStepPercent = 100 / cardsPerView;
  const mobileVisiblePartners =
    showAllMobile || filteredPartners.length <= 6
      ? filteredPartners
      : filteredPartners.slice(0, 6);

  return (
    <div
      className="space-y-5 sm:space-y-6"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Banking and Financial Partners"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1 w-full md:w-auto"
          role="tablist"
          aria-label="Partner categories"
        >
          {TABS.map((tab) => {
            const count =
              tab === 'All'
                ? partners.length
                : partners.filter((p) => p.category === tab).length;
            const isSelected = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                  isSelected
                    ? 'bg-navy text-gold shadow-sm'
                    : 'bg-white text-navy border border-slate-200 hover:border-gold/60'
                }`}
              >
                {tab} <span className="opacity-75">({count})</span>
              </button>
            );
          })}
        </div>

        {maxIndex > 0 && (
          <div className="hidden md:flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous partners"
              className="w-9 h-9 rounded-full border border-slate-200 bg-white text-navy hover:border-gold hover:bg-navy hover:text-gold transition-colors flex items-center justify-center shadow-sm"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next partners"
              className="w-9 h-9 rounded-full border border-slate-200 bg-white text-navy hover:border-gold hover:bg-navy hover:text-gold transition-colors flex items-center justify-center shadow-sm"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Mobile Native Grid Format */}
      <div className="md:hidden pt-2">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
          {mobileVisiblePartners.map((partner) => (
            <PartnerCard key={partner.id} partner={partner} />
          ))}
        </div>

        {filteredPartners.length > 6 && (
          <div className="mt-5 text-center">
            <button
              type="button"
              onClick={() => setShowAllMobile((prev) => !prev)}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-white border border-navy/20 text-navy font-semibold text-xs hover:border-gold transition-colors shadow-sm"
            >
              {showAllMobile
                ? 'Show Fewer Partners'
                : `View All ${filteredPartners.length} Partners`}
            </button>
          </div>
        )}
      </div>

      {/* Tablet/Desktop Horizontal Slider Format */}
      <div className="hidden md:block overflow-hidden pt-3 pb-2 -mx-2 px-2">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{
            transform: `translate3d(-${currentIndex * slideStepPercent}%, 0, 0)`,
          }}
        >
          {filteredPartners.map((partner) => (
            <div
              key={partner.id}
              className="shrink-0 px-2.5"
              style={{ width: `${100 / cardsPerView}%` }}
            >
              <PartnerCard partner={partner} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
