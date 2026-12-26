import { Layers, Calculator, FileCheck2 } from 'lucide-react';
import Reveal from '@/components/common/Reveal';
import BorderBeamCard from '@/components/common/BorderBeamCard';

const TRUST_BANNER_ITEMS = [
  {
    label: 'Personal, Home, Vehicle & Business Options',
    Icon: Layers,
  },
  {
    label: 'Interactive EMI & Daily Overdraft Modeling',
    Icon: Calculator,
  },
  {
    label: 'Structured Documentation Guidance',
    Icon: FileCheck2,
  },
];

export default function TrustBanner() {
  return (
    <section
      aria-label="Key service highlights"
      className="bg-white pt-6 pb-2 sm:pt-8 sm:pb-4"
    >
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
          {TRUST_BANNER_ITEMS.map(({ label, Icon }, idx) => (
            <Reveal
              key={label}
              y={14}
              delay={idx * 0.06}
              className={`h-full ${idx === TRUST_BANNER_ITEMS.length - 1 ? 'col-span-2 md:col-span-1' : ''}`}
            >
              <BorderBeamCard
                duration={9}
                delay={-(idx * 2.5)}
                borderWidth={1.5}
                className="h-full flex flex-col sm:flex-row items-center text-center sm:text-left gap-2.5 sm:gap-3.5 px-3.5 py-3.5 sm:px-6 sm:py-5"
              >
                <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-navy text-gold flex items-center justify-center shrink-0 shadow-xs">
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-navy leading-snug">
                  {label}
                </span>
              </BorderBeamCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
