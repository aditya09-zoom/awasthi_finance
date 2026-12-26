'use client';

import { useState, useMemo } from 'react';
import LoanCard from '@/components/loans/LoanCard';
import CardGrid from '@/components/common/CardGrid';
import { CORE_LOAN_SERVICES } from '@/data/services';

const CATEGORIES = [
  'All Categories',
  'Personal & Family',
  'Property & Housing',
  'Vehicle Mobility',
  'Business & Commercial',
];

export default function ServicesCatalogClient() {
  const [activeCategory, setActiveCategory] = useState('All Categories');

  const filteredServices = useMemo(() => {
    if (activeCategory === 'All Categories') return CORE_LOAN_SERVICES;
    return CORE_LOAN_SERVICES.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="space-y-10">
      {/* Accessible Category Filter Pills */}
      <div
        role="group"
        aria-label="Filter loan services by category"
        className="flex flex-wrap items-center justify-center gap-2.5"
      >
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                active
                  ? 'bg-navy text-gold shadow-card border border-gold/50'
                  : 'bg-white text-navy border border-slate-200 hover:border-gold hover:bg-gold-muted'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Loan Grid */}
      <CardGrid variant="three">
        {filteredServices.map((service, idx) => (
          <LoanCard key={service.id} service={service} index={idx} />
        ))}
      </CardGrid>
    </div>
  );
}
