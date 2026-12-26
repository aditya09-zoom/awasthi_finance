import SectionHeading from '@/components/common/SectionHeading';
import CardGrid from '@/components/common/CardGrid';
import ImageSkeleton from '@/components/common/ImageSkeleton';
import Reveal from '@/components/common/Reveal';
import BorderBeamCard from '@/components/common/BorderBeamCard';

const TRUST_PILLARS = [
  {
    title: 'Dedicated Financial Guidance',
    image: '/images/advantages/dedicated-financial-guidance.webp',
    imageAlt: 'Polished brass compass on navy leather desk mat symbolizing dedicated financial guidance',
  },
  {
    title: 'Multiple Loan Options Under One Roof',
    image: '/images/advantages/multiple-loan-options.webp',
    imageAlt: 'Modern grand corporate glass and marble atrium lobby representing multiple loan options',
  },
  {
    title: 'Attentive Customer Assistance',
    image: '/images/advantages/attentive-customer-assistance.webp',
    imageAlt: 'Executive black and gold headset on marble desk representing attentive customer assistance',
  },
  {
    title: 'Transparent Communication',
    image: '/images/advantages/transparent-communication.webp',
    imageAlt: 'Brass magnifying glass and navy fountain pen on crisp paper representing transparent communication',
  },
  {
    title: 'Trusted Financial Relationships',
    image: '/images/advantages/trusted-financial-relationships.webp',
    imageAlt: 'Symmetrical neoclassical marble bank facade lit in warm gold symbolizing lasting trust',
  },
  {
    title: 'Precision Planning Calculators',
    image: '/images/advantages/precision-planning-calculators.webp',
    imageAlt: 'Sleek navy calculator, leather planner, and gold pen representing precision financial planning',
  },
];

export default function TrustSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            badge="Our Core Advantage"
            title="Why Choose AWASTHI FINANCE?"
            subtitle="We combine responsible financial guidance, organized documentation support, and transparent analytical tools to help you make informed borrowing decisions."
          />
        </Reveal>

        <CardGrid variant="three">
          {TRUST_PILLARS.map(({ title, image, imageAlt }, idx) => (
            <Reveal key={title} delay={idx * 0.06} className="h-full">
              <BorderBeamCard
                duration={9}
                delay={-(idx * 1.5)}
                borderWidth={1.5}
                className="h-full flex flex-col"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <ImageSkeleton
                    src={image}
                    alt={imageAlt}
                    width={960}
                    height={600}
                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 50vw, 33vw"
                    wrapperClassName="w-full h-full"
                    className="group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-3.5 sm:p-5 lg:p-6 flex-1 flex items-center justify-center text-center">
                  <h3 className="font-heading text-xs sm:text-base lg:text-lg font-bold text-navy leading-snug">
                    {title}
                  </h3>
                </div>
              </BorderBeamCard>
            </Reveal>
          ))}
        </CardGrid>
      </div>
    </section>
  );
}
