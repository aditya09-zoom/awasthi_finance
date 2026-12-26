import Button from '@/components/common/Button';
import TextType from '@/components/common/TextType';
import { HERO_TYPING_PHRASES } from '@/data/heroTypingPhrases';
import { ArrowRight } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="py-24 sm:py-32 bg-surface text-center">
      <div className="max-w-xl mx-auto px-4 space-y-5">
        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gold-muted text-navy border border-gold/40">
          Page Not Found
        </span>
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-navy">
          <span className="block text-navy">We Couldn’t Find That Page</span>
          <TextType
            text={HERO_TYPING_PHRASES.notFound}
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
            className="block text-gold-dark text-xl sm:text-2xl font-bold mt-2 leading-snug"
          />
        </h1>
        <p className="text-sm sm:text-base text-slatepro leading-relaxed">
          Explore our complete directory of loan services, interactive EMI &amp; Overdraft calculators, or return to the AWASTHI FINANCE homepage.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
          <Button href="/" variant="navy">
            <span>Return Home</span>
          </Button>
          <Button href="/services" variant="gold">
            <span>Explore Loan Services</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
