import {
  Clock,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import ContactEnquiryForm from '@/components/forms/ContactEnquiryForm';
import SectionHeading from '@/components/common/SectionHeading';
import FAQAccordion from '@/components/common/FAQAccordion';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import TextType from '@/components/common/TextType';
import { HERO_TYPING_PHRASES } from '@/data/heroTypingPhrases';
import {
  CONTACT_CONFIG,
  getWhatsAppUrl,
  getCallHref,
  hasConfiguredPhone,
} from '@/data/contact';
import { ALL_FAQS } from '@/data/faq';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildWebPageSchema } from '@/lib/seo/schema';
import { buildSimpleBreadcrumbs } from '@/lib/seo/breadcrumbs';

export const metadata = buildPageMetadata('/contact');

export default function ContactPage() {
  const breadcrumbs = buildSimpleBreadcrumbs('Contact Us', '/contact');
  return (
    <div>
      <JsonLd
        data={buildWebPageSchema({
          pathname: '/contact',
          title: 'Contact AWASTHI FINANCE',
          description: metadata.description,
          pageType: 'ContactPage',
        })}
      />
      {/* Hero */}
      <section className="relative bg-navy text-white pt-14 pb-24 sm:pt-16 sm:pb-28 text-center overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
          <Breadcrumbs items={breadcrumbs} light className="justify-center mb-2" />
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gold/15 text-gold-light border border-gold/30">
            Get In Touch
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            <span className="block text-white">Contact AWASTHI FINANCE</span>
            <TextType
              text={HERO_TYPING_PHRASES.contact}
              typingSpeed={75}
              pauseDuration={1500}
              deletingSpeed={50}
              deleteMode="backspace"
              typeEffect="none"
              mistakes={0}
              cursorStyle="underscore"
              cursorGlide
              showCursor
              cursorColor="#D4AF37"
              prefixColor="currentColor"
              cursorBlinkDuration={0.5}
              cursorCharacter="_"
              prefix=""
              className="block text-gold text-xl sm:text-2xl lg:text-3xl font-bold mt-2.5 leading-snug"
            />
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Have questions about eligibility checklists, monthly EMIs, or working-capital structures? Reach out to our advisory desk below.
          </p>
        </div>

        <div className="absolute bottom-0 inset-x-0 leading-none pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 1440 84" fill="none" className="w-full h-12 sm:h-16" preserveAspectRatio="none">
            <path d="M0 32C280 88 560 84 840 44C1080 10 1280 8 1440 36V84H0V32Z" fill="#F8FAFC" />
          </svg>
        </div>
      </section>

      {/* Form + Direct Channels */}
      <section id="direct-connect" className="py-16 sm:py-20 bg-surface">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Info Cards */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-navy text-white rounded-3xl p-7 sm:p-8 shadow-card-hover border border-gold/30 space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-gold">
                    Direct Advisory Channels
                  </span>
                  <h2 className="font-heading text-2xl font-bold text-white mt-1.5">
                    Speak With Our Financial Guidance Desk
                  </h2>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                    Choose your preferred channel below or prepare a structured requirement summary using the form.
                  </p>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/5 border border-white/10">
                    <FaWhatsapp className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-white">WhatsApp Consultation</p>
                      <p className="text-xs text-slate-300 mt-0.5">
                        Pre-fill your loan details and connect directly in WhatsApp.
                      </p>
                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-2 text-xs font-bold text-gold hover:underline"
                      >
                        Launch WhatsApp Chat →
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/5 border border-white/10">
                    <FaPhoneAlt className="w-4 h-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-white">Telephone Consultation</p>
                      <p className="text-xs text-slate-300 mt-0.5">
                        {hasConfiguredPhone()
                          ? CONTACT_CONFIG.phoneDisplay || CONTACT_CONFIG.phoneNumber
                          : 'Configure verified business phone number in src/data/contact.js'}
                      </p>
                      {hasConfiguredPhone() && (
                        <a
                          href={getCallHref()}
                          className="inline-block mt-2 text-xs font-bold text-gold hover:underline"
                        >
                          Call Advisory Desk →
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/5 border border-white/10">
                    <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-white">Consultation Hours</p>
                      <p className="text-xs text-slate-300 mt-0.5">{CONTACT_CONFIG.workingHours}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/5 border border-white/10">
                    <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-bold text-white">Advisory Coverage</p>
                      <p className="text-xs text-slate-300 mt-0.5">{CONTACT_CONFIG.officeLocation}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-card flex items-start gap-3.5">
                <ShieldCheck className="w-6 h-6 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-xs sm:text-sm text-slatepro leading-relaxed">
                  <p className="font-bold text-navy mb-1">Zero Spam &amp; Full Customer Control</p>
                  <p>
                    Our contact form validates your enquiry in your browser and opens WhatsApp with your message pre-filled—you review and send it yourself.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Validated Form */}
            <div className="lg:col-span-7">
              <ContactEnquiryForm
                heading="Send a Loan or Consultation Enquiry"
                subheading="Fill in your requirement below. Upon validation, WhatsApp will open with your formatted enquiry pre-filled and ready to send."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact FAQs */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200/70">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Quick Help"
            title="Common Consultation Questions"
            subtitle="Helpful details before initiating your loan enquiry."
          />
          <FAQAccordion items={ALL_FAQS.slice(0, 5)} />
        </div>
      </section>
    </div>
  );
}
