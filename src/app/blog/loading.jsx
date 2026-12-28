import Skeleton, { CardSkeleton } from '@/components/common/Skeleton';

export default function BlogLoading() {
  return (
    <div>
      {/* Compact Navy Hero Skeleton */}
      <section className="bg-[#0B1224] py-14 sm:py-16">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <Skeleton animation="wave" variant="rounded" width={140} height={26} className="bg-white/10" />
            <Skeleton animation="wave" variant="text" width="85%" height={40} className="bg-white/15" />
            <Skeleton animation="wave" variant="text" width="60%" height={28} className="bg-gold/25" />
            <Skeleton animation="wave" variant="text" width="90%" height={16} className="bg-white/10" />
          </div>
          <div className="lg:col-span-6">
            <Skeleton animation="wave" variant="rounded" className="w-full max-w-[33rem] mx-auto aspect-[16/10] bg-white/10" />
          </div>
        </div>
      </section>

      {/* 2-col Mobile / 3-col Desktop Card Grid Skeleton */}
      <section className="py-10 sm:py-16 lg:py-20 bg-surface">
        <div className="max-w-container mx-auto px-3 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-6 lg:gap-8">
            {Array.from({ length: 6 }).map((_, idx) => (
              <CardSkeleton key={idx} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
