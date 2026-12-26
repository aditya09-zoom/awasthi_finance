import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import JsonLd from '@/components/seo/JsonLd';
import { buildBreadcrumbSchema } from '@/lib/seo/schema';

/**
 * Accessible Breadcrumb Navigation + Paired BreadcrumbList JSON-LD
 */
export default function Breadcrumbs({ items = [], light = false, className = '' }) {
  if (!items || items.length < 2) return null;

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(items)} />
      <nav
        aria-label="Breadcrumb"
        className={`flex flex-wrap items-center gap-1.5 text-xs sm:text-sm ${
          light ? 'text-slate-300' : 'text-slatepro'
        } ${className}`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <span key={item.href} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className={`w-3.5 h-3.5 shrink-0 ${light ? 'text-gold/70' : 'text-slate-400'}`}
                  aria-hidden="true"
                />
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className={`font-semibold ${light ? 'text-gold' : 'text-navy'}`}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={`transition-colors ${
                    light ? 'hover:text-gold' : 'hover:text-navy underline-offset-2 hover:underline'
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </span>
          );
        })}
      </nav>
    </>
  );
}
