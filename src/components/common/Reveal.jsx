'use client';

import { motion, useReducedMotion } from 'framer-motion';

/**
 * Accessible Directional Scroll-Reveal Wrapper respecting `prefers-reduced-motion`.
 *
 * Directions:
 * - 'up' (default): subtle fade + upward glide (headings, centered content, cards)
 * - 'left': slide in from left (left-column content)
 * - 'right': slide in from right (right-column content)
 * - 'none': pure fade (optional scale)
 */
export default function Reveal({
  children,
  delay = 0,
  direction = 'up',
  distance = 22,
  y,
  scale = 1,
  duration = 0.58,
  className = '',
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const resolvedY = y !== undefined ? y : direction === 'up' ? distance : 0;
  const resolvedX =
    direction === 'left' ? -distance : direction === 'right' ? distance : 0;

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: resolvedX,
        y: resolvedY,
        scale,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
      }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`af-reveal-safe ${className}`}
    >
      {children}
    </motion.div>
  );
}
