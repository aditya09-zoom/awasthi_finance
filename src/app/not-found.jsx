import Button from '@/components/common/Button';
import PageHeroShell from '@/components/common/PageHeroShell';
import { HERO_TYPING_PHRASES } from '@/data/heroTypingPhrases';
import { FAQPreviewSection } from '@/components/home/HomeBottomSections';
import { ArrowRight } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <>
      <PageHeroShell
        ariaLabel="Page Not Found Hero"
        badge="Page Not Found • 404"
        title="We Couldn’t Find That Page"
        typingPhrases={HERO_TYPING_PHRASES.notFound}
        description="Explore our complete directory of loan services, interactive EMI & Overdraft calculators, or return to the AWASTHI FINANCE homepage."
        media={{
          src: '/images/heroes/not-found-hero.webp',
          alt: 'Brushed champagne-gold compass dial on dark frosted glass pointing along a glowing path back home',
          caption: 'Back On Track',
          tag: '404',
          iconName: 'ShieldCheck',
          width: 1200,
          height: 750,
          sizes: '(max-width: 1024px) 100vw, 44vw',
        }}
        curveFill="#F8FAFC"
      >
        <div className="flex flex-wrap items-center gap-3.5">
          <Button href="/" variant="outlineLight" size="lg">
            <span>Return Home</span>
          </Button>
          <Button href="/services" variant="gold" size="lg">
            <span>Explore Loan Services</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>
      </PageHeroShell>
      <FAQPreviewSection />
    </>
  );
}
