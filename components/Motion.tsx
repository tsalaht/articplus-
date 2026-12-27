'use client';

import { motion, useReducedMotion } from 'framer-motion';

const spring = { type: 'spring' as const, duration: .8, bounce: .12 };

export function Reveal({ children, className = '', delay = 0, distance = 28 }: {
  children: React.ReactNode; className?: string; delay?: number; distance?: number
}) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: distance }}
    whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }}
    transition={{ ...spring, delay }}>{children}</motion.div>;
}

export function Entrance({ children, delay = 0, y = 18, scale = 1, duration = .8, className = '' }: {
  children: React.ReactNode; delay?: number; y?: number; scale?: number; duration?: number; className?: string
}) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y, scale }}
    animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: 'spring', duration, bounce: .12, delay }}>{children}</motion.div>;
}

export function WordReveal({ text, mount = false }: { text: string; mount?: boolean }) {
  const reduced = useReducedMotion();
  const words = text.split(/\s+/);
  return <span className="word-reveal" aria-label={text}>
    {words.map((word, i) => <span key={i} aria-hidden="true">
      <motion.span className="word-token"
        initial={reduced ? false : { opacity: 0, y: mount ? 24 : 18, filter: 'blur(' + (mount ? 12 : 8) + 'px)' }}
        {...(mount ? { animate: { opacity: 1, y: 0, filter: 'blur(0px)' } } : { whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' }, viewport: { once: true, amount: .2 } })}
        transition={{ type: 'spring', duration: .7, bounce: 0, delay: (mount ? .2 : .05) + i * .035 }}>
        {word}
      </motion.span>{i < words.length - 1 ? ' ' : ''}
    </span>)}
  </span>;
}

// The template uses entrance and in-view effects for its main visuals.
export function ScrollStage({ children }: { children: React.ReactNode }) {
  return <div className="stage"><Entrance y={120} scale={.94} duration={1.2} delay={.35}>{children}</Entrance></div>;
}
