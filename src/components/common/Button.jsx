'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Loader2 } from 'lucide-react';
import { openApplyModalFromHref } from '@/lib/applyModal';

export default function Button({
  children,
  href,
  onClick,
  type = 'button',
  variant = 'gold',
  size = 'md',
  loading = false,
  disabled = false,
  external = false,
  className = '',
  ariaLabel,
  ...rest
}) {
  const [navLoading, setNavLoading] = useState(false);

  const isBusy = loading || navLoading;
  const isDisabled = disabled || isBusy;

  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 select-none md:hover:-translate-y-0.5 active:scale-[0.99] disabled:opacity-65 disabled:cursor-not-allowed';

  const variants = {
    gold: 'bg-gold text-navy hover:bg-gold-light shadow-gold border border-gold-dark/20',
    navy: 'bg-navy text-white hover:bg-navy-light shadow-card border border-navy',
    outline: 'bg-white text-navy border-2 border-navy/20 hover:border-gold hover:bg-gold-muted',
    outlineLight:
      'bg-white/10 text-white border border-white/30 hover:bg-white/20 hover:border-gold backdrop-blur-sm',
    whatsapp:
      'bg-[#15803D] text-white hover:bg-[#166534] shadow-card border border-[#14532D]/20',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm min-h-[40px]',
    md: 'px-6 py-3 text-sm sm:text-base min-h-[46px]',
    lg: 'px-7 py-3.5 text-base min-h-[52px]',
  };

  const classes = `${baseStyles} ${variants[variant] || variants.gold} ${sizes[size] || sizes.md} ${className}`;

  if (href) {
    if (href.startsWith('/apply')) {
      return (
        <button
          type="button"
          disabled={isDisabled}
          aria-label={ariaLabel}
          onClick={(e) => {
            if (isDisabled) return;
            if (onClick) onClick(e);
            openApplyModalFromHref(href);
          }}
          className={classes}
          {...rest}
        >
          {children}
        </button>
      );
    }

    if (external || href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:')) {
      return (
        <a
          href={href}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
          onClick={onClick}
          aria-label={ariaLabel}
          className={classes}
          {...rest}
        >
          {isBusy && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
          {children}
        </a>
      );
    }

    const handleInternalClick = (e) => {
      if (isDisabled) {
        e.preventDefault();
        return;
      }
      if (onClick) {
        onClick(e);
      }

      if (typeof window !== 'undefined' && window.location.pathname !== href.split('?')[0]) {
        setNavLoading(true);
        setTimeout(() => setNavLoading(false), 1200);
      }
    };

    return (
      <Link
        href={href}
        onClick={handleInternalClick}
        aria-label={ariaLabel}
        aria-busy={isBusy || undefined}
        className={classes}
        {...rest}
      >
        {isBusy && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={isBusy || undefined}
      aria-label={ariaLabel}
      onClick={(e) => {
        if (isDisabled) return;
        if (onClick) onClick(e);
      }}
      className={classes}
      {...rest}
    >
      {isBusy && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}
