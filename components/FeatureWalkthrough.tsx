'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { MessageCircle, Phone, Send, Users, Video, Wifi, BatteryFull, Play } from 'lucide-react';
import Image from 'next/image';
import { content, type Lang } from '@/lib/content';

const steps = {
  en: [
    ['Messaging', 'Keep conversations moving with messages, shared moments and your closest contacts.'],
    ['Video calls', 'Meet face to face from anywhere with a simple video call.'],
    ['Stories', 'Share photos and short moments with your community.'],
    ['Groups', 'Bring your circles together in a shared conversation.'],
    ['Communities', 'Create a space for people and creators to connect.']
  ],
  fr: [
    ['Messagerie', 'Gardez le contact grâce aux messages et aux moments partagés.'],
    ['Appels vidéo', 'Retrouvez vos proches en face à face, où que vous soyez.'],
    ['Stories', 'Partagez des photos et de courts moments avec votre communauté.'],
    ['Groupes', 'Réunissez vos cercles dans une conversation commune.'],
    ['Communautés', 'Créez un espace de rencontre pour les personnes et les créateurs.']
  ],
  ar: [
    ['المراسلة', 'واصل الحديث مع أصدقائك عبر الرسائل واللحظات المشتركة.'],
    ['مكالمات الفيديو', 'التقِ وجهًا لوجه من أي مكان بمكالمة فيديو بسيطة.'],
    ['القصص', 'شارك الصور واللحظات القصيرة مع مجتمعك.'],
    ['المجموعات', 'اجمع أصدقاءك في محادثة مشتركة.'],
    ['المجتمعات', 'أنشئ مساحة للتواصل بين الأشخاص وصناع المحتوى.']
  ]
};
const icons = [MessageCircle, Video, Play, Users, Users];

function PhoneScreen({ lang, index }: { lang: Lang; index: number }) {
  const Icon = icons[index];
  const p = content[lang].phone;
  return <div className={'walk-screen-content walk-screen-' + index} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
    <div className="walk-screen-heading"><span className="walk-avatar"><Icon size={15}/></span><b>{steps[lang][index][0]}</b></div>
    {index === 0 && <>
      <div className="walk-messages">{p.msgs.map((m, i) => <span key={m} className={i % 2 ? 'mine' : ''}>{m}</span>)}</div>
      <div className="walk-input">{p.input}<Send size={12}/></div>
    </>}
    {index === 1 && <div className="walk-call"><div className="walk-call-avatar">{p.caller[0]}</div><b>{p.caller}</b><small>04:12</small><div><Phone size={15}/><Video size={15}/></div></div>}
    {index === 2 && <div className="walk-story"><div className="walk-sun"/><div className="walk-hill"/><span>{p.reel}</span><Play size={18}/></div>}
    {index >= 3 && <div className="walk-people">
      {(index === 3 ? ['Yasmine', 'Karim', 'Salma'] : ['ARTIC PLUS', 'Creators', 'Community']).map((name, i) =>
        <div key={name}><span className="walk-person-icon">{index === 4 && i === 0 ? <Image src="/brand/favicon.png" alt="" width={23} height={23}/> : name[0]}</span><b>{name}</b><i/></div>)}
    </div>}
  </div>;
}

const screenVariants = {
  enter: (direction: number) => ({ x: direction * 45, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction * -45, opacity: 0 })
};

function WalkGradients({ active, reduced }: { active: number; reduced: boolean | null }) {
  return <div className="walk-gradients" aria-hidden="true">
    {[0, 1, 2, 3, 4].map(index => <motion.div key={index}
      className={`walk-gradient walk-gradient-${index}`}
      initial={false} animate={{ opacity: active === index ? 1 : 0 }}
      transition={{ duration: reduced ? 0 : .6, ease: [.22, 1, .36, 1] }}/>)}
  </div>;
}

export function FeatureWalkthrough({ lang, heading }: { lang: Lang; heading: ReactNode }) {
  const marker = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(max-width: 760px)');
    const update = () => setCompact(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  const { scrollYProgress } = useScroll({ target: marker, offset: ['start start', 'end start'] });
  // Match the mobile sticky stage's position below the floating header.
  const { scrollYProgress: mobileProgress } = useScroll({ target: marker, offset: ['start 78px', 'end 78px'] });
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const phoneY = useTransform(scrollYProgress, [0, .12, .88, 1], [18, 0, 0, -10]);
  const [state, setState] = useState({ active: 0, direction: 1 });
  function updateFromScroll(value: number) {
    const active = Math.max(0, Math.min(4, Math.round(value * 4)));
    setState(previous => previous.active === active ? previous : { active, direction: active > previous.active ? 1 : -1 });
  }
  useMotionValueEvent(scrollYProgress, 'change', value => {
    if (reduced || compact) return;
    updateFromScroll(value);
  });
  useMotionValueEvent(mobileProgress, 'change', value => {
    if (!reduced && compact) updateFromScroll(value);
  });
  function select(index: number) {
    if (reduced) {
      setState(previous => ({ active: index, direction: index >= previous.active ? 1 : -1 }));
      return;
    }
    const el = marker.current;
    if (!el) return;
    const start = window.scrollY + el.getBoundingClientRect().top - (compact ? 78 : 0);
    window.scrollTo({ top: start + el.getBoundingClientRect().height * index / 4, behavior: 'smooth' });
  }
  const { active, direction } = state;
  return <>
    <div className="walk-desktop-heading">{heading}</div>
    <div className={reduced ? 'walkthrough walk-reduced' : 'walkthrough'}>
    <div className="walk-track" ref={marker} aria-hidden="true"/>
    <div className="walk-stage">
      <div className="walk-wide-background" aria-hidden="true">
        <WalkGradients active={active} reduced={reduced}/>
      </div>
      <div className="walk-mobile-heading">{heading}</div>
      <div className="walk-card">
      <div className="walk-background" aria-hidden="true"><div className="walk-ring"/><div className="walk-ring"/><div className="walk-ring"/>
        <div className="walk-mobile-gradients"><WalkGradients active={active} reduced={reduced}/></div>
      </div>
      <div className="walk-steps" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <div className="walk-step-count">0{active + 1} <span>/ 05</span></div>
        <div className="walk-step-list">
          {steps[lang].map(([title, description], i) => <div key={title} className={active === i ? 'walk-step selected' : 'walk-step'}>
            <button type="button" onClick={() => select(i)} aria-pressed={active === i}>{title}</button>
            <AnimatePresence initial={false}>
              {active === i && <motion.p initial={reduced ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: .25 }}>{description}</motion.p>}
            </AnimatePresence>
          </div>)}
        </div>
        <div className="walk-progress" aria-hidden="true"><motion.i style={{ scaleX: reduced || compact ? (active + 1) / 5 : progress }}/></div>
      </div>
      <motion.div className="walk-phone-area" aria-label={steps[lang][active][0]} style={{ y: reduced || compact ? 0 : phoneY }}>
        <div className="walk-phone">
          <div className="walk-phone-screen">
            <div className="walk-status"><b>9:41</b><span><Wifi size={12}/><BatteryFull size={14}/></span></div>
            <div className="walk-island"/>
            <div className="walk-screen-window">
              <AnimatePresence initial={false} custom={direction}>
                <motion.div key={active} className="walk-screen-layer" custom={direction}
                  variants={screenVariants} initial={reduced ? false : 'enter'} animate="center"
                  exit={reduced ? { opacity: 0 } : 'exit'} transition={{ duration: .32, ease: [.22, 1, .36, 1] }}>
                  <PhoneScreen lang={lang} index={active}/>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="walk-home-bar"/>
          </div>
        </div>
      </motion.div>
      </div>
    </div>
    </div>
  </>;
}
