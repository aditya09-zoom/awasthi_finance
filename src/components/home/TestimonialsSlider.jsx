'use client';

import { useEffect, useState, useCallback } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, Quote, Star } from 'lucide-react';
import BorderBeamCard from '@/components/common/BorderBeamCard';

export default function TestimonialsSlider({ testimonials = [] }) {
  const prefersReducedMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);

  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth < 768) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };

    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  const totalItems = testimonials.length;
  const maxIndex = Math.max(0, totalItems - cardsPerView);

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
    const timer = setInterval(goToNext, 5500);
    return () => clearInterval(timer);
  }, [prefersReducedMotion, isPaused, maxIndex, goToNext]);

  if (!totalItems) return null;

  const totalStops = maxIndex + 1;
  const slideStepPercent = 100 / cardsPerView;

  const handleTouchStart = (e) => {
    setTouchStartX(e.touches?.[0]?.clientX ?? null);
    setIsPaused(true);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX !== null) {
      const endX = e.changedTouches?.[0]?.clientX ?? touchStartX;
      const diff = touchStartX - endX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) {
          goToNext();
        } else {
          goToPrev();
        }
      }
    }
    setTouchStartX(null);
    setIsPaused(false);
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="region"
      aria-roledescription="carousel"
      aria-label="Client Google Reviews"
    >
      <div className="overflow-hidden py-2 -mx-2 px-2">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{
            transform: `translate3d(-${currentIndex * slideStepPercent}%, 0, 0)`,
          }}
        >
          {testimonials.map((item, idx) => (
            <div
              key={item.id}
              className="shrink-0 px-2 sm:px-3 flex"
              style={{ width: `${100 / cardsPerView}%` }}
            >
              <BorderBeamCard
                as="article"
                duration={10 + (idx % 3)}
                delay={idx * 0.7}
                className="w-full p-5 sm:p-6 flex flex-col justify-between bg-white"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div
                      className="flex items-center gap-0.5 text-gold"
                      aria-label={`${item.rating || 5} out of 5 stars`}
                    >
                      {Array.from({ length: item.rating || 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-4 h-4 fill-gold text-gold"
                          aria-hidden="true"
                        />
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1 rounded-full bg-navy/5 border border-navy/10 px-2.5 py-1 text-[11px] font-semibold text-navy">
                      Google Review
                    </span>
                  </div>

                  <div className="relative">
                    <Quote
                      className="w-6 h-6 text-gold/35 mb-2"
                      aria-hidden="true"
                    />
                    <blockquote className="text-xs sm:text-sm text-navy/90 leading-relaxed line-clamp-6">
                      “{item.quote}”
                    </blockquote>
                  </div>
                </div>

                <footer className="mt-5 pt-4 border-t border-slate-200/80 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-10 h-10 rounded-full bg-navy text-gold font-bold text-xs flex items-center justify-center shrink-0 ring-2 ring-gold/30"
                      aria-hidden="true"
                    >
                      {item.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-bold text-navy truncate">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-slatepro truncate">
                        {item.loanCategory} • {item.timeAgo}
                      </p>
                    </div>
                  </div>

                  {item.reviewUrl && (
                    <a
                      href={item.reviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-navy hover:text-gold transition-colors shrink-0"
                      aria-label={`View ${item.name}'s review on Google`}
                    >
                      Google
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </footer>
              </BorderBeamCard>
            </div>
          ))}
        </div>
      </div>

      {totalStops > 1 && (
        <div className="mt-6 sm:mt-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Review slides">
            {Array.from({ length: totalStops }).map((_, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to review slide ${idx + 1}`}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-7 bg-gold'
                      : 'w-2 bg-navy/20 hover:bg-navy/40'
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous reviews"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-slate-200 bg-white text-navy hover:border-gold hover:bg-navy hover:text-gold transition-colors flex items-center justify-center shadow-sm"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next reviews"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-slate-200 bg-white text-navy hover:border-gold hover:bg-navy hover:text-gold transition-colors flex items-center justify-center shadow-sm"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
