import Link from 'next/link';
import { BookOpen, ArrowRight, Clock } from 'lucide-react';
import ImageSkeleton from '@/components/common/ImageSkeleton';
import BorderBeamCard from '@/components/common/BorderBeamCard';
import CardGrid from '@/components/common/CardGrid';
import SectionHeading from '@/components/common/SectionHeading';

export default function RelatedArticles({
  title = 'Helpful Blog Articles',
  subtitle = 'In-depth educational reads supporting smarter repayment and documentation decisions.',
  guides = [],
  className = 'bg-surface border-t border-slate-200/70',
}) {
  if (!guides || guides.length === 0) return null;

  return (
    <section className={`py-14 sm:py-16 ${className}`}>
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading badge="From Our Blog" title={title} subtitle={subtitle} />
        <CardGrid variant="two">
          {guides.map((guide, idx) => (
            <BorderBeamCard
              key={guide.slug}
              as="article"
              duration={9.5}
              delay={-(idx * 2.1)}
              borderWidth={1.5}
              className="flex flex-col"
            >
              <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                <ImageSkeleton
                  src={guide.image}
                  alt={guide.title}
                  width={1200}
                  height={750}
                  sizes="(max-width: 768px) 50vw, 50vw"
                  wrapperClassName="w-full h-full"
                  className="group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-3.5 sm:p-6 flex flex-col flex-1">
                <div className="flex flex-wrap items-center gap-2 text-[10px] sm:text-xs font-semibold text-slatepro mb-2">
                  <span className="px-2 py-0.5 rounded-full bg-gold-muted text-navy border border-gold/40 font-bold">
                    {guide.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3 text-gold-dark" aria-hidden="true" />
                    {guide.readTime}
                  </span>
                </div>
                <h3 className="font-heading text-xs sm:text-lg font-bold text-navy leading-snug">
                  {guide.title}
                </h3>
                <p className="text-[11px] sm:text-sm text-slatepro mt-1.5 line-clamp-2 sm:line-clamp-3 flex-1">
                  {guide.excerpt}
                </p>
                <Link
                  href={guide.href || `/blog/${guide.slug}`}
                  className="mt-3 sm:mt-4 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-navy group-hover:text-gold-dark"
                >
                  <BookOpen className="w-3.5 h-3.5 text-gold-dark" aria-hidden="true" />
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gold-dark" aria-hidden="true" />
                </Link>
              </div>
            </BorderBeamCard>
          ))}
        </CardGrid>
      </div>
    </section>
  );
}
