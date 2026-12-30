import HeroSection from '@/components/home/HeroSection';
import TrustBanner from '@/components/home/TrustBanner';
import TrustSection from '@/components/home/TrustSection';
import LoanServicesSection from '@/components/home/LoanServicesSection';
import EMIPreviewSection from '@/components/home/EMIPreviewSection';
import OfficeLocationMapSection from '@/components/home/OfficeLocationMapSection';
import JsonLd from '@/components/seo/JsonLd';
import {
  PartnersSection,
  HowItWorksSection,
  TestimonialsSection,
  FAQPreviewSection,
  ContactCTASection,
} from '@/components/home/HomeBottomSections';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildWebPageSchema, buildFAQSchema } from '@/lib/seo/schema';
import { ALL_FAQS } from '@/data/faq';

export const metadata = buildPageMetadata('/');

export default function HomePage() {
  const featuredFaqs = ALL_FAQS.filter((f) => f.featuredOnHome);
  return (
    <>
      <JsonLd
        data={[
          buildWebPageSchema({
            pathname: '/',
            title: 'AWASTHI FINANCE | Trusted Finance Partner',
            description: metadata.description,
          }),
          buildFAQSchema(featuredFaqs),
        ]}
      />
      <HeroSection />
      <TrustBanner />
      <TrustSection />
      <LoanServicesSection />
      <EMIPreviewSection />
      <PartnersSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <FAQPreviewSection />
      <OfficeLocationMapSection />
      <ContactCTASection />
    </>
  );
}
