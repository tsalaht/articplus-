'use client';

import { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Radio, Users, Play, Layers } from 'lucide-react';
import { Device } from './Product';
import { type Lang } from '@/lib/content';

const copy = {
  en: [
    ['Stories', 'Share a glimpse of your day with the people who matter.'],
    ['Reels', 'Discover and share short, expressive video moments.'],
    ['Live moments', 'Connect face to face and share the moment together.'],
    ['Community', 'Bring your people together in a space of your own.']
  ],
  fr: [
    ['Stories', 'Partagez un aperçu de votre journée avec vos proches.'],
    ['Reels', 'Découvrez et partagez de courts moments vidéo.'],
    ['Moments en direct', 'Retrouvez-vous face à face et partagez l’instant.'],
    ['Communauté', 'Réunissez vos proches dans votre propre espace.']
  ],
  ar: [
    ['القصص', 'شارك لمحة من يومك مع من يهمك.'],
    ['المقاطع', 'اكتشف وشارك لحظات فيديو قصيرة.'],
    ['اللحظات المباشرة', 'تواصلوا وجهًا لوجه وشاركوا اللحظة.'],
    ['المجتمع', 'اجمع أصدقاءك في مساحة خاصة بكم.']
  ]
};
const icons = [Layers, Play, Radio, Users];

function FeatureArt({ index }: { index: number }) {
  const id = useId().replace(/:/g, '');
  const metal = id + 'metal', edge = id + 'edge', shine = id + 'shine';
  return <svg className="bento-art" viewBox="0 0 160 140" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id={metal} x1="20" y1="10" x2="135" y2="130" gradientUnits="userSpaceOnUse">
        <stop stopColor="#fff"/><stop offset=".22" stopColor="#c7ddff"/><stop offset=".46" stopColor="#8199dc"/><stop offset=".7" stopColor="#e6c9ff"/><stop offset="1" stopColor="#9670d5"/>
      </linearGradient>
      <linearGradient id={edge} x1="30" y1="20" x2="130" y2="120" gradientUnits="userSpaceOnUse">
        <stop stopColor="#8296d4"/><stop offset=".5" stopColor="#51448c"/><stop offset="1" stopColor="#ad72d4"/>
      </linearGradient>
      <radialGradient id={shine} cx=".3" cy=".2" r=".85">
        <stop stopColor="#fff"/><stop offset=".38" stopColor="#bcd9ff"/><stop offset=".78" stopColor="#8c83d9"/><stop offset="1" stopColor="#6654a6"/>
      </radialGradient>
    </defs>
    {index === 0 && <g transform="rotate(-13 80 70)">
      {[22, 14, 6].map((offset, i) => <g key={offset} transform={`translate(${offset} ${offset / 2})`}>
        <rect x="29" y="25" width="79" height="91" rx="16" fill={`url(#${edge})`}/>
        <rect x="26" y="20" width="79" height="91" rx="16" fill={`url(#${metal})`} stroke="#fff" strokeOpacity=".7"/>
        {i === 2 && <><path d="M37 83l19-23 13 15 12-12 15 20v15H37z" fill="#7b00a8" opacity=".65"/><circle cx="82" cy="43" r="7" fill="#fff" opacity=".85"/></>}
      </g>)}
    </g>}
    {index === 1 && <g transform="rotate(-12 80 70)">
      <circle cx="82" cy="75" r="48" fill={`url(#${edge})`}/>
      <circle cx="77" cy="68" r="48" fill={`url(#${shine})`} stroke="#fff" strokeOpacity=".8"/>
      <circle cx="77" cy="68" r="36" stroke="#fff" strokeOpacity=".55"/>
      <path d="M67 48l28 20-28 20z" fill={`url(#${edge})`} stroke="#dbe2ff" strokeWidth="2" strokeLinejoin="round"/>
    </g>}
    {index === 2 && <g transform="rotate(-12 80 70)">
      {[51, 37, 23].map(r => <circle key={r} cx="80" cy="70" r={r} stroke={`url(#${metal})`} strokeWidth="8"/>)}
      <circle cx="80" cy="70" r="13" fill={`url(#${shine})`}/>
      <circle cx="120" cy="36" r="9" fill={`url(#${shine})`} stroke="#fff"/>
    </g>}
    {index === 3 && <g>
      <path d="M45 91L82 42l35 51-72-2" stroke={`url(#${edge})`} strokeWidth="7" strokeLinejoin="round"/>
      {[[45,91,19],[82,42,23],[117,93,20]].map(([cx,cy,r]) => <circle key={cx} cx={cx} cy={cy} r={r} fill={`url(#${shine})`} stroke="#e9edff" strokeWidth="1.5"/>)}
    </g>}
  </svg>;
}

export function StoryBento({ lang }: { lang: Lang }) {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const items = copy[lang];
  const Icon = icons[active];
  return <div className="story-bento" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
    <div className={'bento-hero bento-hero-' + active}>
      <div className="bento-hero-top"><span className="bento-brand"><Icon size={15}/>{items[active][0]}</span><span>0{active + 1} / 04</span></div>
      <div className="bento-hero-art">
        <div className="bento-halo"/>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={active} className="bento-preview"
            initial={reduced ? false : { opacity: 0, y: 12, rotate: -6 }}
            animate={{ opacity: 1, y: 0, rotate: -7 }}
            exit={{ opacity: 0, y: -8 }} transition={{ duration: .25 }}>
            {active < 3 ? <Device lang={lang} kind={active === 2 ? 'call' : 'reels'}/> : <FeatureArt index={3}/>}
          </motion.div>
        </AnimatePresence>
        <div className="bento-float" aria-hidden="true"><Icon size={19}/></div>
      </div>
      <div className="bento-hero-copy" aria-live="polite"><h3>{items[active][0]}</h3><p>{items[active][1]}</p></div>
    </div>
    <div className="bento-options" aria-label={lang === 'ar' ? 'التجارب' : lang === 'fr' ? 'Expériences' : 'Experiences'}>
      {items.map(([title], index) => <button key={title} type="button" className={active === index ? 'bento-option selected' : 'bento-option'}
        aria-pressed={active === index} onClick={() => setActive(index)}>
        <span className="bento-option-top"><span>0{index + 1}</span><ArrowUpRight size={16}/></span>
        <FeatureArt index={index}/>
        <span className="bento-option-title">{title}</span>
      </button>)}
    </div>
  </div>;
}
