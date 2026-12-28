import Skeleton from '@/components/common/Skeleton';

export default function BlogDetailLoading() {
  return (
    <div>
      {/* Article Hero Skeleton */}
      <section className="bg-[#0B1224] py-14 sm:py-16">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <Skeleton animation="wave" variant="rounded" width={120} height={24} className="bg-white/10" />
            <Skeleton animation="wave" variant="text" width="90%" height={36} className="bg-white/15" />
            <Skeleton animation="wave" variant="text" width="75%" height={36} className="bg-white/15" />
            <Skeleton animation="wave" variant="text" width="88%" height={16} className="bg-white/10" />
          </div>
          <div className="lg:col-span-6">
            <Skeleton animation="wave" variant="rounded" className="w-full max-w-[33rem] mx-auto aspect-[16/10] bg-white/10" />
          </div>
        </div>
      </section>

      {/* Article Body Skeleton */}
      <div className="py-10 sm:py-16 bg-surface">
        <div className="max-w-4xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-6">
          <Skeleton animation="wave" variant="rounded" height={160} className="w-full" />
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 space-y-4">
            <Skeleton animation="wave" variant="text" width="55%" height={26} />
            <Skeleton animation="wave" variant="text" width="100%" height={16} />
            <Skeleton animation="wave" variant="text" width="96%" height={16} />
            <Skeleton animation="wave" variant="text" width="88%" height={16} />
            <Skeleton animation="wave" variant="rounded" height={180} className="w-full mt-4" />
          </div>
        </div>
      </div>
    </div>
  );
}
