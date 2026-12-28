'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import ImageSkeleton from '@/components/common/ImageSkeleton';
import IconMapper from '@/components/common/IconMapper';
import BorderBeam from '@/components/common/BorderBeam';

export default function LoanCard({ service, index = 0 }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      whileHover={prefersReducedMotion ? undefined : { y: -6 }}
      className="af-border-beam-card group relative cursor-pointer bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-card hover:shadow-card-hover hover:border-gold/50 transition-[box-shadow,border-color] duration-300 flex flex-col overflow-hidden h-full"
    >
      {/* Card Image with Skeleton & Subtle Hover Zoom */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        <ImageSkeleton
          src={service.image}
          alt={service.imageAlt}
          width={1200}
          height={750}
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 50vw, 33vw"
          wrapperClassName="w-full h-full"
          className="group-hover:scale-105 transition-transform duration-500"
        />
        <span className="hidden sm:inline-flex absolute top-3.5 left-3.5 z-20 items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-navy/90 text-gold-light backdrop-blur-xs border border-gold/30">
          <IconMapper name={service.iconName} className="w-3.5 h-3.5 text-gold" />
          <span>{service.badge}</span>
        </span>
      </div>

      {/* Card Body */}
      <div className="p-3.5 sm:p-6 lg:p-7 flex flex-col flex-1">
        <h3 className="font-heading text-sm sm:text-xl font-bold text-navy group-hover:text-navy-light transition-colors leading-snug">
          {service.title}
        </h3>
        <p className="text-xs sm:text-sm text-slatepro leading-relaxed mt-1.5 sm:mt-2.5 line-clamp-3 sm:line-clamp-none flex-1">
          {service.shortDescription}
        </p>

        <div className="mt-3 sm:mt-5 pt-2.5 sm:pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <Link
            href={service.href}
            aria-label={`Learn more about ${service.title}`}
            className="inline-flex items-center gap-1 sm:gap-2 text-xs sm:text-sm font-bold text-navy group-hover:text-gold-dark transition-colors"
          >
            <span>Learn More</span>
            <ArrowRight
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold-dark group-hover:translate-x-1 transition-transform shrink-0"
              aria-hidden="true"
            />
          </Link>
          <Link
            href={`/apply?type=${encodeURIComponent(service.title)}`}
            aria-label={`Apply now for ${service.title}`}
            className="px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-lg bg-gold-muted hover:bg-gold text-navy text-[11px] sm:text-xs font-bold border border-gold/40 transition-colors"
          >
            Apply
          </Link>
        </div>
      </div>

      <BorderBeam duration={8.5} delay={-(index * 1.4)} borderWidth={1.5} />
    </motion.article>
  );
}
