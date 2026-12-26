import { ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import LoanCard from '@/components/loans/LoanCard';
import Button from '@/components/common/Button';
import CardGrid from '@/components/common/CardGrid';
import { CORE_LOAN_SERVICES } from '@/data/services';

/**
 * Homepage Loan Services Section (Section 6D)
 * Displays strictly 6 featured loan cards (not every product) + center-aligned View All Services CTA.
 */
export default function LoanServicesSection() {
  const featuredLoans = CORE_LOAN_SERVICES.filter((s) => s.featuredOnHome).slice(0, 6);

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-surface border-t border-slate-200/70">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Tailored Credit Solutions"
          title="Explore Our Featured Loan Services"
          subtitle="Thoughtfully structured financial options covering personal milestones, homeownership, vehicle mobility, higher education, and enterprise growth."
        />

        <CardGrid variant="three">
          {featuredLoans.map((service, index) => (
            <LoanCard key={service.id} service={service} index={index} />
          ))}
        </CardGrid>

        {/* Center-Aligned Primary Section CTA */}
        <div className="mt-12 text-center">
          <Button href="/services" variant="navy" size="lg">
            <span>View All Loan Services</span>
            <ArrowRight className="w-4 h-4 text-gold" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
