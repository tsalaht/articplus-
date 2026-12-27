'use client';
import { useEffect, useRef } from 'react';
import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight, MessageCircle, Video, Play } from 'lucide-react';
import { Device, ProductStage } from './Product';
import { Reveal, WordReveal } from './Motion';
import { ScrollMarquee } from './ScrollExperience';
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
  const stats = ({
    en: [['1','Shared space','Conversation and video'],['3','Languages','Arabic, English and French'],['5','Audiences','Users, creators, teams and partners'],['3','Experiences','Messages, calls and stories']],
    fr: [['1','Espace partagé','Conversation et vidéo'],['3','Langues','Arabe, anglais et français'],['5','Publics','Utilisateurs, créateurs, équipes et partenaires'],['3','Expériences','Messages, appels et stories']],
    ar: [['1','مساحة مشتركة','المحادثة والفيديو'],['3','لغات','العربية والإنجليزية والفرنسية'],['5','فئات','المستخدمون والمبدعون والفرق والشركاء'],['3','تجارب','الرسائل والمكالمات والقصص']]
  })[lang];
  const icons = [MessageCircle, Video, Play];
  const storyLabels = ({ en: ['Stories','Reels','Live moments','Community'], fr: ['Stories','Reels','Moments en direct','Communauté'], ar: ['القصص','المقاطع','اللحظات المباشرة','المجتمع'] })[lang];
  return <div className="template-sections">
    <Ticker lang={lang}/>
    <section id="features" className="template-stats">
      <ScrollMarquee lang={lang}/>
      <Reveal><div className="section-heading"><div className="eyebrow light-label">ARTIC PLUS</div><h2><WordReveal text={c.pages[0][1]}/></h2><p>{h.missionSub}</p></div></Reveal>
      <div className="stat-grid">{stats.map(([n,title,body],i) => <Reveal key={title} delay={i*.15}><article className={'stat-card stat-'+i}><small>0{i+1}</small><strong>{n}</strong><h3>{title}</h3><p>{body}</p></article></Reveal>)}</div>
    </section>
    <section className="template-overview">
      <Reveal distance={60} className="overview-visual"><div className="template-phone"><Device lang={lang} kind="chat"/></div></Reveal>
      <Reveal delay={.15} className="overview-copy"><div className="eyebrow light-label">{c.offer}</div><h2><WordReveal text={c.pages[0][1]}/></h2><p>{c.pages[0][2]}</p>
        <div className="overview-list">{c.pages[0][4].map(([title,body],i) => { const Icon = icons[i]; return <Reveal key={title} delay={.2+i*.1}><div className="overview-item"><span><Icon size={19}/></span><div><b>{title}</b><p>{body}</p></div></div></Reveal>; })}</div>
        <Link href={`/${lang}/users`} className="button primary">{c.nav[0]}<ArrowUpRight size={16}/></Link>
      </Reveal>
    </section>
    <section className="template-stories">
      <Reveal><div className="section-heading"><div className="eyebrow light-label">{storyLabels[0]}</div><h2><WordReveal text={h.stories[2][0]}/></h2><p>{h.stories[2][1]}</p></div></Reveal>
      <div className="story-dashboard">
        <Reveal distance={50}><div className="dashboard-chart"><b>{storyLabels[0]}</b><div className="chart-bars">{[38,55,42,68,49,75,57,86,66,96,71,88].map((v,i) => <motion.i key={i} initial={{scaleY: 0}} whileInView={{scaleY: 1}} viewport={{once:true}} transition={{duration:.65, delay:i*.035, ease:[.22,1,.36,1]}} style={{height:v+'%'}}/>)}</div>
          {storyLabels.map((s,i) => <div className="chart-line" key={s}><span>{s}</span><i style={{width: (75-i*14)+'%'}}/></div>)}
        </div></Reveal>
        <div className="story-tile-grid">{storyLabels.map((s,i) => <Reveal key={s} delay={i*.12}><article className="story-tile"><span>0{i+1}</span><h3>{s}</h3></article></Reveal>)}</div>
      </div>
    </section>
    <section className="template-creator">
      <Reveal><div className="section-heading"><div className="eyebrow light-label">{c.pages[1][0]}</div><h2><WordReveal text={c.pages[1][1]}/></h2><p>{c.pages[1][2]}</p></div></Reveal>
      <Reveal distance={50}><div className="creator-stage"><ProductStage lang={lang}/></div></Reveal>
      <Link href={`/${lang}/influentials`} className="button primary">{c.nav[1]}<ArrowUpRight size={16}/></Link>
    </section>
  </div>;
}
