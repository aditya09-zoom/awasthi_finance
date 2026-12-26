'use client';

import { useState, useEffect, useRef, useMemo } from 'react';

const DEFAULT_TYPING_SPEED = 75;
const DEFAULT_PAUSE_DURATION = 1500;
const DEFAULT_DELETING_SPEED = 50;
const DEFAULT_CURSOR_BLINK_DURATION = 0.5;

const CURSOR_GLYPH_MAP = {
  underscore: '_',
  bar: '|',
  block: '█',
};

/**
 * Reusable TextType typing animation component for Next.js App Router.
 *
 * - SSR-safe & hydration-safe: renders the first phrase statically on initial render
 *   so SEO crawlers and first-paint users always read meaningful copy.
 * - Zero CLS: reserves exact layout height using the longest phrase when `reserveSpace` is true.
 * - Accessible: honors `prefers-reduced-motion` and exposes a stable `.sr-only` heading text
 *   while hiding character-by-character mutations from assistive tech.
 */
export default function TextType({
  text = [],
  typingSpeed = DEFAULT_TYPING_SPEED,
  pauseDuration = DEFAULT_PAUSE_DURATION,
  deletingSpeed = DEFAULT_DELETING_SPEED,
  deleteMode = 'backspace', // 'backspace' | 'word' | 'clear'
  typeEffect = 'none', // 'none' | 'fade'
  mistakes = 0,
  cursorStyle = 'underscore', // 'underscore' | 'bar' | 'block'
  cursorGlide = true,
  showCursor = true,
  cursorColor = 'currentColor',
  prefixColor = 'currentColor',
  cursorBlinkDuration = DEFAULT_CURSOR_BLINK_DURATION,
  cursorCharacter,
  prefix = '',
  loop = true,
  startOnVisible = true,
  reserveSpace = true,
  as: Component = 'span',
  className = '',
  srOnlyText,
}) {
  const phrases = useMemo(() => {
    const raw = Array.isArray(text) ? text : [text];
    const cleaned = raw.filter((item) => typeof item === 'string' && item.length > 0);
    return cleaned.length > 0 ? cleaned : [''];
  }, [text]);

  const longestPhrase = useMemo(
    () => phrases.reduce((a, b) => (b.length > a.length ? b : a), phrases[0] || ''),
    [phrases]
  );

  const containerRef = useRef(null);
  const [hasMounted, setHasMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(!startOnVisible);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Start on the full first phrase so SSR HTML === initial client HTML (zero hydration mismatch)
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(phrases[0] || '');
  const [phase, setPhase] = useState('pausing'); // 'typing' | 'pausing' | 'deleting'
  const [isIdleBlink, setIsIdleBlink] = useState(true);
  const [mistakeChar, setMistakeChar] = useState('');

  // Client mount & prefers-reduced-motion check
  useEffect(() => {
    setHasMounted(true);

    if (typeof window === 'undefined' || !window.matchMedia) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(mq.matches);
    updatePreference();

    if (mq.addEventListener) {
      mq.addEventListener('change', updatePreference);
      return () => mq.removeEventListener('change', updatePreference);
    }
    mq.addListener(updatePreference);
    return () => mq.removeListener(updatePreference);
  }, []);

  // Reset cleanly if phrase array identity/content meaningfully changes
  const phrasesKey = phrases.join('\u0000');
  useEffect(() => {
    setPhraseIndex(0);
    setDisplayedText(phrases[0] || '');
    setMistakeChar('');
    setPhase('pausing');
    setIsIdleBlink(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phrasesKey]);

  // IntersectionObserver to start animation when visible
  useEffect(() => {
    if (!hasMounted || !startOnVisible) {
      if (hasMounted) setIsVisible(true);
      return;
    }

    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMounted, startOnVisible]);

  // Main typing engine
  useEffect(() => {
    if (!hasMounted || !isVisible || prefersReducedMotion || phrases.length <= 1) {
      return;
    }

    const currentPhrase = phrases[phraseIndex] || '';
    let timerId;

    if (phase === 'pausing') {
      setIsIdleBlink(true);
      if (!loop && phraseIndex === phrases.length - 1) {
        return;
      }
      timerId = window.setTimeout(() => {
        setPhase('deleting');
        setIsIdleBlink(false);
      }, pauseDuration);
    } else if (phase === 'deleting') {
      setIsIdleBlink(false);
      if (displayedText.length === 0) {
        const nextIdx = (phraseIndex + 1) % phrases.length;
        setPhraseIndex(nextIdx);
        setPhase('typing');
      } else {
        timerId = window.setTimeout(() => {
          if (deleteMode === 'clear') {
            setDisplayedText('');
          } else if (deleteMode === 'word') {
            const trimmed = displayedText.trimEnd();
            const lastSpace = trimmed.lastIndexOf(' ');
            setDisplayedText(lastSpace === -1 ? '' : trimmed.slice(0, lastSpace + 1));
          } else {
            // Default: backspace
            setDisplayedText((prev) => prev.slice(0, -1));
          }
        }, deletingSpeed);
      }
    } else if (phase === 'typing') {
      setIsIdleBlink(false);
      if (mistakeChar) {
        // Erase temporary mistake character before typing the real one
        timerId = window.setTimeout(() => {
          setMistakeChar('');
        }, Math.max(deletingSpeed, 60));
      } else if (displayedText.length < currentPhrase.length) {
        timerId = window.setTimeout(() => {
          const nextChar = currentPhrase[displayedText.length];
          const shouldMistake =
            mistakes > 0 &&
            nextChar &&
            nextChar !== ' ' &&
            Math.random() < Math.min(mistakes, 1);

          if (shouldMistake) {
            const typoPool = 'aeioulnrst';
            const altChar =
              typoPool.find((ch) => ch !== nextChar.toLowerCase()) || 'e';
            setMistakeChar(altChar);
          } else {
            setDisplayedText(currentPhrase.slice(0, displayedText.length + 1));
          }
        }, typingSpeed);
      } else {
        setPhase('pausing');
      }
    }

    return () => {
      if (timerId) window.clearTimeout(timerId);
    };
  }, [
    hasMounted,
    isVisible,
    prefersReducedMotion,
    phrases,
    phraseIndex,
    displayedText,
    phase,
    pauseDuration,
    typingSpeed,
    deletingSpeed,
    deleteMode,
    mistakes,
    loop,
    mistakeChar,
  ]);

  const resolvedCursorChar =
    cursorCharacter !== undefined && cursorCharacter !== ''
      ? cursorCharacter
      : CURSOR_GLYPH_MAP[cursorStyle] || '_';

  const shouldRenderCursor = showCursor && !prefersReducedMotion;
  const visibleText = `${displayedText}${mistakeChar}`;

  const renderAnimatedText = () => {
    if (typeEffect === 'fade' && visibleText.length > 0 && hasMounted && !prefersReducedMotion) {
      const staticPart = visibleText.slice(0, -1);
      const latestChar = visibleText.slice(-1);
      return (
        <>
          {staticPart}
          <span key={visibleText.length} className="af-type-fade-char">
            {latestChar}
          </span>
        </>
      );
    }
    return visibleText;
  };

  return (
    <Component ref={containerRef} className={`af-text-type ${className}`}>
      {/* Stable text for screen readers and SEO crawlers */}
      <span className="sr-only">{srOnlyText || `${prefix}${phrases[0] || ''}`}</span>

      {/* Visual typing layer with optional height-reserving ghost span to prevent CLS */}
      <span
        aria-hidden="true"
        className={reserveSpace ? 'grid items-start' : 'inline'}
      >
        {reserveSpace && (
          <span className="col-start-1 row-start-1 invisible select-none pointer-events-none break-words">
            {prefix && <span>{prefix}</span>}
            <span>{longestPhrase}</span>
            {shouldRenderCursor && (
              <span className="inline-block ml-[0.04em]">{resolvedCursorChar}</span>
            )}
          </span>
        )}

        <span
          className={`${
            reserveSpace ? 'col-start-1 row-start-1' : 'inline'
          } break-words`}
        >
          {prefix && (
            <span style={{ color: prefixColor }}>{prefix}</span>
          )}
          <span>{renderAnimatedText()}</span>
          {shouldRenderCursor && (
            <span
              className={`af-text-type-cursor ${
                cursorGlide ? 'af-text-type-cursor--glide' : ''
              } ${isIdleBlink ? 'af-text-type-cursor--blink' : ''} ${
                cursorStyle === 'underscore'
                  ? 'af-text-type-cursor--underscore'
                  : ''
              }`}
              style={{
                color: cursorColor,
                animationDuration: `${cursorBlinkDuration}s`,
              }}
            >
              {resolvedCursorChar}
            </span>
          )}
        </span>
      </span>
    </Component>
  );
}
