import Skeleton, { CardSkeleton } from '@/components/common/Skeleton';

export default function ServicesLoading() {
  return (
    <div>
      <section className="bg-[#0B1224] py-14 sm:py-16">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <Skeleton animation="wave" variant="rounded" width={160} height={26} className="bg-white/10" />
            <Skeleton animation="wave" variant="text" width="88%" height={40} className="bg-white/15" />
            <Skeleton animation="wave" variant="text" width="65%" height={28} className="bg-gold/25" />
          </div>
          <div className="lg:col-span-6">
            <Skeleton animation="wave" variant="rounded" className="w-full max-w-[33rem] mx-auto aspect-[16/10] bg-white/10" />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 lg:gap-8">
            {Array.from({ length: 6 }).map((_, idx) => (
              <CardSkeleton key={idx} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
