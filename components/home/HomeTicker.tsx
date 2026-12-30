'use client';
import { useEffect, useRef } from 'react';
import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from 'framer-motion';
import { type Lang } from '@/lib/content';

export function HomeTicker({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLDivElement>(null);
  const width = useRef(0);
  const hover = useRef(false);
  const x = useMotionValue(0);
  const reduced = useReducedMotion();
  const words = ({ en: ['Messaging','Video calls','Stories','Communities','Groups'], fr: ['Messagerie','Appels vidéo','Stories','Communautés','Groupes'], ar: ['المراسلة','مكالمات الفيديو','القصص','المجتمعات','المجموعات'] })[lang];
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => { width.current = el.getBoundingClientRect().width; };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  useAnimationFrame((_, delta) => {
    if (reduced || !width.current) return;
    const next = x.get() - Math.min(delta, 50) * .04 * (hover.current ? .4 : 1);
    x.set(next <= -width.current ? next + width.current : next);
  });
  return <div className="template-ticker" onMouseEnter={() => { hover.current = true; }} onMouseLeave={() => { hover.current = false; }} aria-hidden="true" dir="ltr">
    <motion.div className="ticker-track" style={{ x }}>
      {[0,1,2,3].map(i => <div className="ticker-group" ref={i === 0 ? ref : undefined} key={i} dir={lang === 'ar' ? 'rtl' : 'ltr'}>{words.map(w => <span key={w}>{w}</span>)}</div>)}
    </motion.div>
  </div>;
}

