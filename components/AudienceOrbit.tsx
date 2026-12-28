'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Briefcase, Handshake, TrendingUp, UserRound, Video } from 'lucide-react';
import { content, slugs, type Lang } from '@/lib/content';

const icons = [UserRound, Video, Briefcase, TrendingUp, Handshake];
const labels = {
  en: { eyebrow: 'Explore audiences', link: 'Explore this page', diagram: 'Select an audience' },
  fr: { eyebrow: 'Explorer les publics', link: 'Explorer cette page', diagram: 'Choisir un public' },
  ar: { eyebrow: 'استكشف الفئات', link: 'استكشف الصفحة', diagram: 'اختر فئة' }
};

// Positions follow the tilted outer ellipse in the illustration.
const nodes = Array.from({ length: 5 }, (_, i) => {
  const angle = (-90 + i * 72) * Math.PI / 180;
  const tilt = -20 * Math.PI / 180;
  const x = 230 * Math.cos(angle), y = 145 * Math.sin(angle);
  return {
    x: 300 + x * Math.cos(tilt) - y * Math.sin(tilt),
    y: 210 + x * Math.sin(tilt) + y * Math.cos(tilt)
  };
});

export function AudienceOrbit({ lang }: { lang: Lang }) {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const c = content[lang];
  const selected = nodes[active];
  return <div className="audience-explorer" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
    <div className="audience-diagram" aria-label={labels[lang].diagram}>
      <div className="audience-diagram-inner" dir="ltr">
        <svg className="audience-orbits" viewBox="0 0 600 420" aria-hidden="true">
          <defs>
            <linearGradient id="audience-orbit-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#037fe1"/><stop offset=".55" stopColor="#a978ff"/><stop offset="1" stopColor="#e900cb"/>
            </linearGradient>
          </defs>
          <g transform="rotate(-20 300 210)" fill="none" stroke="#c9baff" strokeOpacity=".25">
            <ellipse cx="300" cy="210" rx="270" ry="173"/>
            <ellipse cx="300" cy="210" rx="230" ry="145"/>
            <ellipse cx="300" cy="210" rx="177" ry="108"/>
            <ellipse cx="300" cy="210" rx="122" ry="73"/>
            <motion.ellipse cx="300" cy="210" rx="230" ry="145" stroke="url(#audience-orbit-gradient)"
              strokeOpacity=".8" strokeWidth="2" strokeDasharray="18 850"
              animate={reduced ? {} : { strokeDashoffset: [0, -868] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}/>
          </g>
          <motion.line x1="300" y1="210" x2={selected.x} y2={selected.y}
            stroke="url(#audience-orbit-gradient)" strokeWidth="1.5" strokeDasharray="4 6"
            animate={{ x2: selected.x, y2: selected.y }} transition={{ duration: reduced ? 0 : .35 }}/>
        </svg>
        <div className="audience-core"><Image src="/brand/artic-symbol-color.png" alt="" width={55} height={55}/></div>
        {nodes.map((node, i) => {
          const Icon = icons[i];
          return <button key={i} type="button" className={active === i ? 'audience-node selected' : 'audience-node'}
            style={{ left: node.x / 6 + '%', top: node.y / 4.2 + '%' }}
            aria-label={c.nav[i]} aria-pressed={active === i} onClick={() => setActive(i)}>
            <Icon size={21}/>
          </button>;
        })}
      </div>
      <span className="audience-diagram-caption" aria-hidden="true">ARTIC PLUS · 0{active + 1}</span>
    </div>
    <div className="audience-panel">
      <div className="audience-panel-label"><span className="pulse-dot"/>{labels[lang].eyebrow}</div>
      <div className="audience-list">
        {c.nav.map((name, i) => {
          const Icon = icons[i];
          const isActive = active === i;
          return <div key={name} className={isActive ? 'audience-row selected' : 'audience-row'}>
            <button type="button" className="audience-row-button" aria-pressed={isActive} onClick={() => setActive(i)}>
              <span className="audience-row-icon"><Icon size={19}/></span>
              <span>{name}</span><small>0{i + 1}</small>
            </button>
            <AnimatePresence initial={false}>
              {isActive && <motion.div className="audience-row-detail"
                initial={reduced ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }} transition={{ duration: .22 }}>
                <p>{c.pages[i][2]}</p>
                <Link href={`/${lang}/${slugs[i]}`}>{labels[lang].link}<ArrowUpRight size={15}/></Link>
              </motion.div>}
            </AnimatePresence>
          </div>;
        })}
      </div>
    </div>
  </div>;
}
