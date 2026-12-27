'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Device, type Kind } from './Product';
import { Reveal, WordReveal } from './Motion';
import { content, slugs, type Lang } from '@/lib/content';

export function ScrollMarquee({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], ['-8%', '-43%']);
  const words = ({ en: ['CHAT', 'CALL', 'SHARE', 'CONNECT'], fr: ['DISCUTEZ', 'APPELEZ', 'PARTAGEZ', 'CONNECTEZ'], ar: ['تحدث', 'اتصل', 'شارك', 'تواصل'] })[lang];
  return <div ref={ref} className="scroll-marquee" aria-hidden="true" dir="ltr">
    <motion.div className="marquee-track" style={{ x: reduced ? 0 : x }}>
      {[0, 1, 2, 3].map(n => <span key={n} dir={lang === 'ar' ? 'rtl' : 'ltr'}>{words.join(' · ')} · </span>)}
    </motion.div>
  </div>;
}

export function StorySequence({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [active, setActive] = useState(0);
  const rotate = useTransform(scrollYProgress, [0, .33, .66, 1], [-5, 4, -4, 3]);
  const scale = useTransform(scrollYProgress, [0, .5, 1], [.94, 1.02, .96]);
  useMotionValueEvent(scrollYProgress, 'change', value => {
    const next = Math.min(2, Math.floor(value * 3));
    setActive(previous => previous === next ? previous : next);
  });
  const stories = content[lang].home.stories;
  const kinds: Kind[] = ['chat', 'call', 'reels'];
  return <div ref={ref} className="sequence">
    <div className="sequence-copy">
      {stories.map(([title, body], i) => <article className={active === i ? 'sequence-step active' : 'sequence-step'} key={title}>
        <span className="sequence-number">0{i + 1} / 03</span>
        <h3>{title}</h3><p>{body}</p>
        <div className="mobile-story-art"><Device lang={lang} kind={kinds[i]}/></div>
      </article>)}
    </div>
    <div className="sequence-sticky" aria-hidden="true">
      <div className={'sequence-art sequence-art-' + active}>
        <div className="sequence-halo"/>
        <motion.div className="sequence-device" style={{ rotate: reduced ? 0 : rotate, scale: reduced ? 1 : scale }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={active} initial={reduced ? false : { opacity: 0, y: 28, rotate: 6 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, y: -22, rotate: -6 }} transition={{ duration: .35 }}>
              <Device lang={lang} kind={kinds[active]}/>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  </div>;
}

export function AudienceOrbit({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const visible = useInView(ref);
  const c = content[lang];
  return <div ref={ref} className="orbit-scene">
    <motion.div className="rotating-ring" animate={{rotate: visible && !reduced ? 360 : 0}} transition={{duration:60, repeat: visible && !reduced ? Infinity : 0, ease:'linear'}}/>
    <div className="orbit-center"><Image src="/brand/artic-symbol-color.png" alt="" width={52} height={52}/><span>ARTIC PLUS</span></div>
    <div className="orbit-node-ring">
      {c.nav.map((name, i) => <motion.div key={name} className={`orbit-node node-${i}`}
        initial={reduced ? false : {opacity:0, y:28}} whileInView={{opacity:1, y:0}} viewport={{once:true, amount:.2}}
        transition={{type:'spring', duration:.8, bounce:.12, delay:i*.15}}>
        <Link href={`/${lang}/${slugs[i]}`}><span>{name}</span><ArrowUpRight size={15}/></Link>
      </motion.div>)}
    </div>
  </div>;
}

function OfferRow({ lang, item, index }: { lang: Lang; item: [string, string]; index: number }) {
  const kinds: Kind[] = ['chat', 'call', 'reels'];
  return <article className={'offer-row offer-row-' + index}>
    <Reveal className="offer-illustration sequence-art" distance={50}>
      <div className="sequence-halo"/>
      <div className="sequence-device">
        <Device lang={lang} kind={kinds[index % 3]}/>
      </div>
    </Reveal>
    <Reveal className="offer-copy" delay={.15}>
      <span className="sequence-number">0{index + 1} / 03</span>
      <h3><WordReveal text={item[0]}/></h3>
      {!item[1].startsWith('[') && <p>{item[1]}</p>}
    </Reveal>
  </article>;
}

export function ScrollOfferRows({ lang, offers }: { lang: Lang; offers: [string, string][] }) {
  return <div className="offer-rows">{offers.map((item, index) => <OfferRow key={item[0]} lang={lang} item={item} index={index}/>)}</div>;
}
