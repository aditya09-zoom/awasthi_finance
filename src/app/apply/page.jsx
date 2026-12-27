import { Suspense } from 'react';
import ApplyPageClient from '@/components/forms/ApplyPageClient';
import { FAQPreviewSection } from '@/components/home/HomeBottomSections';
import { buildPageMetadata } from '@/lib/seo/metadata';

export const metadata = buildPageMetadata('/apply');

export default function ApplyPage() {
  return (
    <>
      <Suspense
        fallback={
          <div className="py-24 max-w-3xl mx-auto px-4">
            <div className="h-96 rounded-3xl af-skeleton-shimmer" />
          </div>
        }
      >
        <ApplyPageClient />
      </Suspense>
      <FAQPreviewSection />
    </>
  );
}
