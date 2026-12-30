import { Clock, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import Reveal from '@/components/common/Reveal';
import BorderBeamCard from '@/components/common/BorderBeamCard';
import { CONTACT_CONFIG, getCallHref, hasConfiguredPhone } from '@/data/contact';

export default function OfficeLocationMapSection() {
  return (
    <section
      aria-label="AWASTHI FINANCE Office Location"
      className="py-16 sm:py-20 bg-white border-t border-slate-200/70"
    >
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            badge="Visit Our Office"
            title="Find AWASTHI FINANCE in Noida Sector 110"
            subtitle="Meet our loan advisory desk in person for documentation review, eligibility discussion, and tailored financing guidance."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <Reveal direction="left" className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl sm:rounded-3xl bg-navy text-white p-6 sm:p-8 shadow-elevated border border-white/10 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 border border-gold/30 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    Direct Office Location
                  </span>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-white mt-3">
                    {CONTACT_CONFIG.brandName}
                  </h3>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-white">Office Address</p>
                      <p className="text-slate-300 leading-relaxed mt-0.5">
                        {CONTACT_CONFIG.officeLocation}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-white">Consultation Hours</p>
                      <p className="text-slate-300 mt-0.5">{CONTACT_CONFIG.workingHours}</p>
                    </div>
                  </div>

                  {hasConfiguredPhone() && (
                    <div className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-white">Direct Desk</p>
                        <a
                          href={getCallHref()}
                          className="text-gold hover:text-gold-light font-semibold transition-colors inline-block mt-0.5"
                        >
                          {CONTACT_CONFIG.phoneDisplay}
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <a
                href={CONTACT_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold hover:bg-gold-light text-navy font-bold text-sm px-5 py-3.5 transition-colors shadow-sm"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Get Directions on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.08} className="lg:col-span-7 flex">
            <BorderBeamCard
              duration={11}
              borderWidth={1.5}
              hoverLift={false}
              className="w-full p-2 sm:p-2.5 bg-white overflow-hidden"
            >
              <div className="relative w-full h-[280px] sm:h-[360px] lg:h-full min-h-[340px] rounded-xl sm:rounded-2xl overflow-hidden bg-slate-100">
                <iframe
                  title="AWASTHI FINANCE Office Location on Google Maps"
                  src={CONTACT_CONFIG.googleMapsEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </BorderBeamCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
