import { Suspense } from 'react';
import ApplyPageClient from '@/components/forms/ApplyPageClient';
import Skeleton from '@/components/common/Skeleton';
import { FAQPreviewSection } from '@/components/home/HomeBottomSections';
import { buildPageMetadata } from '@/lib/seo/metadata';

export const metadata = buildPageMetadata('/apply');

export default function ApplyPage() {
  return (
    <>
      <Suspense
        fallback={
          <div className="py-24 max-w-3xl mx-auto px-4 space-y-4">
            <Skeleton animation="wave" variant="rounded" height={384} className="w-full" />
          </div>
        }
      >
        <ApplyPageClient />
      </Suspense>
      <FAQPreviewSection />
    </>
  );
}
