import { Building2, Landmark, ShieldCheck } from 'lucide-react';
import BorderBeamCard from '@/components/common/BorderBeamCard';
import ImageSkeleton from '@/components/common/ImageSkeleton';
import { PARTNER_CATEGORY_ORDER } from '@/data/partners';

const CATEGORY_META = {
  'Government Banks': {
    Icon: Landmark,
    description: 'Public sector banking institutions for home, education, personal, and business financing.',
  },
  'Private Banks': {
    Icon: ShieldCheck,
    description: 'Leading private sector banks offering retail, mortgage, auto, and working capital solutions.',
  },
  NBFCs: {
    Icon: Building2,
    description: 'RBI-registered Non-Banking Financial Companies supporting flexible personal and MSME credit.',
  },
};

export default function PartnersDirectory({ partners = [] }) {
  if (!partners.length) return null;

  const grouped = PARTNER_CATEGORY_ORDER.map((category) => ({
    category,
    items: partners.filter((p) => p.category === category),
    meta: CATEGORY_META[category] || { Icon: Landmark, description: '' },
  })).filter((group) => group.items.length > 0);

  return (
    <div className="space-y-10 sm:space-y-12">
      {grouped.map(({ category, items, meta }) => {
        const CategoryIcon = meta.Icon;
        return (
          <div key={category} className="space-y-4 sm:space-y-5">
            <div className="flex flex-col items-center text-center sm:flex-row sm:items-center sm:justify-between sm:text-left gap-2.5 pb-3 border-b border-slate-200/80">
              <div className="flex flex-col sm:flex-row items-center gap-2.5 sm:gap-3">
                <div className="w-9 h-9 rounded-xl bg-navy text-gold flex items-center justify-center shrink-0">
                  <CategoryIcon className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-heading text-base sm:text-xl font-bold text-navy">
                    {category}
                  </h3>
                  {meta.description && (
                    <p className="text-xs sm:text-sm text-slatepro">{meta.description}</p>
                  )}
                </div>
              </div>
              <span className="self-center inline-flex items-center rounded-full bg-navy/5 border border-navy/10 px-3 py-1 text-xs font-semibold text-navy">
                {items.length} Partners
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 sm:gap-4">
              {items.map((partner, idx) => (
                <BorderBeamCard
                  key={partner.id}
                  duration={10 + (idx % 3)}
                  delay={(idx % 6) * 0.4}
                  borderWidth={1.25}
                  className="p-3.5 sm:p-4 bg-white flex flex-col items-center justify-center text-center min-h-[104px] sm:min-h-[112px] hover:border-gold/60 transition-colors"
                >
                  {partner.logo ? (
                    <div className="h-11 sm:h-12 w-full flex items-center justify-center mb-2.5">
                      <img
                        src={partner.logo}
                        alt={`${partner.name} logo`}
                        loading="lazy"
                        decoding="async"
                        className="max-h-10 sm:max-h-11 max-w-[85%] w-auto h-auto object-contain"
                      />
                    </div>
                  ) : (
                    <div
                      className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-navy text-gold font-heading text-[11px] sm:text-xs font-bold tracking-wider mb-2.5 ring-1 ring-gold/30"
                      aria-hidden="true"
                    >
                      {partner.shortCode || partner.name.slice(0, 3).toUpperCase()}
                    </div>
                  )}
                  <p className="font-heading text-xs sm:text-sm font-bold text-navy leading-snug">
                    {partner.name}
                  </p>
                  <p className="text-[10px] sm:text-[11px] text-slatepro mt-1">
                    {partner.category}
                  </p>
                </BorderBeamCard>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
