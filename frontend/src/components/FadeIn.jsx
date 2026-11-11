import React from 'react';
import { motion } from 'framer-motion';

/**
 * FadeIn – scroll-triggered reveal wrapper using Framer Motion's whileInView.
 *
 * Props:
 *   children  – content to animate
 *   delay     – stagger delay in seconds (default 0)
 *   duration  – animation duration in seconds (default 0.6)
 *   y         – initial vertical offset in px (default 24)
 *   className – forwarded to the wrapper div
 *   once      – only animate the first time the element enters viewport (default true)
 */
export default function FadeIn({
  children,
  delay = 0,
  duration = 0.6,
  y = 24,
  className = '',
  once = true,
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-60px' }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
