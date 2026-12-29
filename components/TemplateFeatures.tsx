'use client';
import { useEffect, useRef } from 'react';
import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight, MessageCircle, Video, Play } from 'lucide-react';
import { Device, ProductStage } from './Product';
import { Reveal, WordReveal } from './Motion';
import { FeatureWalkthrough } from './FeatureWalkthrough';
import { StoryBento } from './StoryBento';
import { content, type Lang } from '@/lib/content';

function Ticker({ lang }: { lang: Lang }) {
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

export function TemplateFeatures({ lang }: { lang: Lang }) {
  const c = content[lang], h = c.home;
  const icons = [MessageCircle, Video, Play];
  const storyLabel = ({ en: 'Stories', fr: 'Stories', ar: 'القصص' })[lang];
  return <div className="template-sections">
    <Ticker lang={lang}/>
    <section id="features" className="template-stats">
      <FeatureWalkthrough lang={lang} heading={<Reveal><div className="section-heading"><div className="eyebrow light-label">ARTIC PLUS</div><h2><WordReveal text={c.pages[0][1]}/></h2><p>{h.missionSub}</p></div></Reveal>}/>
    </section>
    <section className="template-overview">
      <Reveal distance={60} className="overview-visual"><div className="template-phone"><Device lang={lang} kind="chat"/></div></Reveal>
      <Reveal delay={.15} className="overview-copy"><div className="eyebrow light-label">{c.offer}</div><h2><WordReveal text={c.pages[0][1]}/></h2><p>{c.pages[0][2]}</p>
        <div className="overview-list">{c.pages[0][4].map(([title,body],i) => { const Icon = icons[i]; return <Reveal key={title} delay={.2+i*.1}><div className="overview-item"><span><Icon size={19}/></span><div><b>{title}</b><p>{body}</p></div></div></Reveal>; })}</div>
        <Link href={`/${lang}/users`} className="button primary">{c.nav[0]}<ArrowUpRight size={16}/></Link>
      </Reveal>
    </section>
    <section className="template-stories">
      <Reveal><div className="section-heading"><div className="eyebrow light-label">{storyLabel}</div><h2><WordReveal text={h.stories[2][0]}/></h2><p>{h.stories[2][1]}</p></div></Reveal>
      <Reveal distance={32}><StoryBento lang={lang}/></Reveal>
    </section>
    <section className="template-creator">
      <Reveal><div className="section-heading"><div className="eyebrow light-label">{c.pages[1][0]}</div><h2><WordReveal text={c.pages[1][1]}/></h2><p>{c.pages[1][2]}</p></div></Reveal>
      <Reveal distance={50}><div className="creator-stage"><ProductStage lang={lang}/></div></Reveal>
      <Link href={`/${lang}/influentials`} className="button primary">{c.nav[1]}<ArrowUpRight size={16}/></Link>
    </section>
  </div>;
}
