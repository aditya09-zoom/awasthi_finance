import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import CardGrid from '@/components/common/CardGrid';
import SectionHeading from '@/components/common/SectionHeading';
import BorderBeamCard from '@/components/common/BorderBeamCard';

export default function RelatedPages({
  title = 'Explore Related Tools & Loan Pages',
  subtitle = 'Continue comparing structures, repayment math, and documentation checklists.',
  pages = [],
  className = 'bg-white border-t border-slate-200/70',
}) {
  if (!pages || pages.length === 0) return null;

  return (
    <section className={`py-14 sm:py-16 ${className}`}>
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading badge="Related Resources" title={title} subtitle={subtitle} />
        <CardGrid variant={pages.length === 4 ? 'four' : 'threeCompact'}>
          {pages.map((page, idx) => (
            <BorderBeamCard
              key={page.href}
              duration={9.5}
              delay={-(idx * 1.8)}
              borderWidth={1.5}
              className="h-full bg-surface"
            >
              <Link
                href={page.href}
                className="h-full p-4 sm:p-6 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <h3 className="font-heading text-sm sm:text-base font-bold text-navy group-hover:text-navy-light leading-snug">
                    {page.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slatepro mt-1.5 sm:mt-2 leading-relaxed">
                    {page.desc}
                  </p>
                </div>
                <span className="mt-3 sm:mt-4 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-navy group-hover:text-gold-dark">
                  <span>Explore</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 text-gold-dark group-hover:translate-x-1 transition-transform"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </BorderBeamCard>
          ))}
        </CardGrid>
      </div>
    </section>
  );
}
