'use client';

import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import FAQAccordion from '@/components/common/FAQAccordion';
import { ALL_FAQS, FAQ_CATEGORIES } from '@/data/faq';
import { CORE_LOAN_SERVICES } from '@/data/services';

export default function FAQHubClient() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');

  // Combine general FAQs + product-specific FAQs into a comprehensive directory
  const combinedFaqs = useMemo(() => {
    const productFaqs = CORE_LOAN_SERVICES.flatMap((srv) =>
      (srv.faqs || []).map((f, i) => ({
        id: `${srv.id}-faq-${i}`,
        category:
          srv.category === 'Personal & Family'
            ? 'Personal & Education'
            : srv.category === 'Property & Housing'
              ? 'Home & Property'
              : srv.category === 'Vehicle Mobility'
                ? 'Car & Used Car'
                : 'Business & Overdraft',
        question: f.question,
        answer: f.answer,
      }))
    );
    return [...ALL_FAQS, ...productFaqs];
  }, []);

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return combinedFaqs.filter((item) => {
      const catMatch = selectedCategory === 'All' || item.category === selectedCategory;
      const textMatch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [combinedFaqs, selectedCategory, query]);

  return (
    <div className="space-y-8">
      {/* Search Input */}
      <div className="max-w-xl mx-auto">
        <label htmlFor="faq-search" className="sr-only">
          Search frequently asked questions
        </label>
        <div className="relative">
          <Search
            className="w-5 h-5 text-slatepro absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="faq-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions about loans, documents, EMIs, or overdraft..."
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white border border-slate-300 shadow-xs text-sm text-navy focus:border-navy"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div
        role="group"
        aria-label="Filter FAQs by topic"
        className="flex flex-wrap items-center justify-center gap-2"
      >
        {FAQ_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
                active
                  ? 'bg-navy text-gold border border-gold/50'
                  : 'bg-white text-navy border border-slate-200 hover:border-gold hover:bg-gold-muted'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Results */}
      {filteredFaqs.length > 0 ? (
        <FAQAccordion items={filteredFaqs} />
      ) : (
        <div className="max-w-xl mx-auto bg-white rounded-2xl p-8 text-center border border-slate-200">
          <p className="font-heading font-bold text-navy">
            No matching questions found for “{query}”
          </p>
          <p className="text-sm text-slatepro mt-1">
            Try clearing your search or selecting “All” topics above.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('All');
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-navy text-gold text-xs font-bold"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
