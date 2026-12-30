'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';
import { FaWhatsapp, FaPhoneAlt, FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { FOOTER_LINKS } from '@/data/navigation';
import {
  CONTACT_CONFIG,
  getWhatsAppUrl,
  getCallHref,
  hasConfiguredPhone,
} from '@/data/contact';

export default function Footer() {
  const [phoneInfoVisible, setPhoneInfoVisible] = useState(false);
  const [socialNotice, setSocialNotice] = useState('');
  const currentYear = new Date().getFullYear();

  const socialItems = [
    {
      id: 'facebook',
      label: 'AWASTHI FINANCE on Facebook',
      name: 'Facebook',
      href: CONTACT_CONFIG.socialLinks?.facebook || '',
      Icon: FaFacebookF,
      className: 'bg-[#1877F2] text-white',
    },
    {
      id: 'instagram',
      label: 'AWASTHI FINANCE on Instagram',
      name: 'Instagram',
      href: CONTACT_CONFIG.socialLinks?.instagram || '',
      Icon: FaInstagram,
      className: 'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white',
    },
    {
      id: 'linkedin',
      label: 'AWASTHI FINANCE on LinkedIn',
      name: 'LinkedIn',
      href: CONTACT_CONFIG.socialLinks?.linkedin || '',
      Icon: FaLinkedinIn,
      className: 'bg-[#0A66C2] text-white',
    },
    {
      id: 'twitter',
      label: 'AWASTHI FINANCE on X',
      name: 'X (Twitter)',
      href: CONTACT_CONFIG.socialLinks?.twitter || '',
      Icon: FaXTwitter,
      className: 'bg-[#000000] text-white border border-white/25',
    }
  ];

  return (
    <footer className="bg-navy text-white border-t-4 border-gold pb-24 md:pb-0">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-10 sm:pb-12">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-5 gap-y-9 sm:gap-x-8 lg:gap-8">

          <div className="col-span-2 lg:col-span-4 space-y-5 flex flex-col items-center text-center md:items-start md:text-left">
            <Link
              href="/"
              className="inline-block bg-white px-4 py-2.5 rounded-2xl shadow-md border border-gold/40 mx-auto md:mx-0"
              aria-label="AWASTHI FINANCE Home"
            >
              <Image
                src="/images/branding/awasthi-finance-logo.webp"
                alt="AWASTHI FINANCE - Trusted Finance Partner"
                width={240}
                height={120}
                className="h-12 w-auto object-contain"
              />
            </Link>

            <p className="text-sm text-slate-300 leading-relaxed max-w-sm mx-auto md:mx-0">
              <strong className="text-white font-semibold">AWASTHI FINANCE</strong> is your dedicated financial guidance and loan facilitation partner—helping individuals, families, and enterprises explore structured personal, housing, vehicle, education, and commercial credit solutions with complete clarity.
            </p>

            <div className="pt-1 w-full">
              <p className="text-xs font-bold uppercase tracking-wider text-gold mb-3">
                Connect With Us
              </p>
              <ul className="flex flex-wrap items-center justify-center md:justify-start gap-2.5" role="list">
                {socialItems.map(({ id, label, name, href, Icon, className, alwaysLive }) => {
                  const isConfigured = alwaysLive || Boolean(href && href.trim());
                  return (
                    <li key={id}>
                      {isConfigured ? (
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={label}
                          title={name}
                          className={`w-10 h-10 rounded-full inline-flex items-center justify-center shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:brightness-110 ${className}`}
                        >
                          <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          aria-label={label}
                          title={`${name} (configure link in src/data/contact.js)`}
                          onClick={() => setSocialNotice(name)}
                          className={`w-10 h-10 rounded-full inline-flex items-center justify-center shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:brightness-110 ${className}`}
                        >
                          <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
              {socialNotice && (
                <p role="status" className="text-xs text-gold-light mt-2.5 leading-snug">
                  Add your official {socialNotice} profile URL in{' '}
                  <code>src/data/contact.js</code> under <code>socialLinks</code>.
                </p>
              )}
            </div>
          </div>

          <div className="col-span-1 lg:col-span-2 min-w-0">
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-gold mb-3.5 sm:mb-4">
              Quick Links
            </h2>
            <ul className="space-y-2 sm:space-y-2.5" role="list">
              {FOOTER_LINKS.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs sm:text-sm text-slate-300 hover:text-gold transition-colors inline-flex items-center gap-1"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-1 lg:col-span-3 min-w-0">
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-gold mb-3.5 sm:mb-4">
              Loan Services
            </h2>
            <ul className="space-y-2 sm:space-y-2.5" role="list">
              {FOOTER_LINKS.loanServices.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs sm:text-sm text-slate-300 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:block gap-6 lg:space-y-6">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-gold mb-4">
                Financial Calculators
              </h2>
              <ul className="space-y-2.5" role="list">
                {FOOTER_LINKS.calculators.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-300 hover:text-gold transition-colors inline-flex items-center gap-1"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-gold mb-3">
                Contact & Consultation
              </h2>
              <div className="space-y-2.5 text-sm text-slate-300">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <a
                    href={CONTACT_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold transition-colors"
                  >
                    {CONTACT_CONFIG.officeLocation}
                  </a>
                </p>
                <p className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{CONTACT_CONFIG.workingHours}</span>
                </p>
                {CONTACT_CONFIG.email && (
                  <p className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                    <a
                      href={`mailto:${CONTACT_CONFIG.email}`}
                      className="hover:text-gold transition-colors"
                    >
                      {CONTACT_CONFIG.email}
                    </a>
                  </p>
                )}
              </div>
              {phoneInfoVisible && !hasConfiguredPhone() && (
                <p role="status" className="text-xs text-gold-light mt-2 leading-snug">
                  Set official business phone in <code>src/data/contact.js</code> or reach us via the{' '}
                  <Link href="/contact" className="underline font-semibold">
                    Contact Us
                  </Link>{' '}
                  enquiry form.
                </p>
              )}
            </div>
          </div>
        </div>
        <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row flex-wrap items-center justify-between gap-3 sm:gap-4 text-xs text-slate-300 text-center sm:text-left">
          <p>© {currentYear} AWASTHI FINANCE. All rights reserved.</p>
          <p>
            Design And Developed By -{' '}
            <a
              href="https://www.zoomdigital.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold hover:text-gold-light underline-offset-4 hover:underline transition-colors"
            >
              Zoom Digital
            </a>
          </p>
          <div className="flex items-center gap-6">
            {FOOTER_LINKS.legal.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-gold transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
