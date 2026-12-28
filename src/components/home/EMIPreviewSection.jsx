import { ArrowRight, Layers } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import EMICalculator from '@/components/calculators/EMICalculator';
import Button from '@/components/common/Button';
import Reveal from '@/components/common/Reveal';

export default function EMIPreviewSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white border-t border-slate-200/70">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            badge="Interactive Repayment Planner"
            title="Plan Your Monthly EMI With Complete Clarity"
            subtitle="Test loan amounts, interest rates, and tenure options in real time using our reducing-balance EMI calculator."
          />
        </Reveal>

        <EMICalculator compactPreview />

        <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3.5 sm:gap-4 text-center">
          <Button href="/emi-calculator" variant="navy" size="lg" className="w-full sm:w-auto">
            <span>Explore Full EMI &amp; Yearly Amortization Table</span>
            <ArrowRight className="w-4 h-4 text-gold" aria-hidden="true" />
          </Button>
          <Button href="/overdraft-calculator" variant="outline" size="lg" className="w-full sm:w-auto">
            <Layers className="w-4 h-4 text-gold-dark" aria-hidden="true" />
            <span>Try Daily Overdraft Calculator</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
