'use client';

import { createRef, useMemo, type RefObject } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, MessageCircle, Users, Video } from 'lucide-react';
import { Device, type Kind } from './Product';
import { content, type Lang } from '@/lib/content';

const features = {
  en: [
    ['Messaging', 'Keep conversations moving with messages, shared moments and your closest contacts.', 'Chat', 'Messages'],
    ['Video calls', 'Meet face to face from anywhere with a simple video call.', 'Video', 'Calling'],
    ['Stories', 'Share photos and short moments with your community.', 'Sharing', 'Stories'],
    ['Groups', 'Bring your circles together in a shared conversation.', 'Chat', 'Groups'],
    ['Communities', 'Create a space for people and creators to connect.', 'Community', 'Creators']
  ],
  fr: [
    ['Messagerie', 'Gardez le contact grâce aux messages et aux moments partagés.', 'Discussion', 'Messages'],
    ['Appels vidéo', 'Retrouvez vos proches en face à face, où que vous soyez.', 'Vidéo', 'Appels'],
    ['Stories', 'Partagez des photos et de courts moments avec votre communauté.', 'Partage', 'Stories'],
    ['Groupes', 'Réunissez vos cercles dans une conversation commune.', 'Discussion', 'Groupes'],
    ['Communautés', 'Créez un espace de rencontre pour les personnes et les créateurs.', 'Communauté', 'Créateurs']
  ],
  ar: [
    ['المراسلة', 'واصل الحديث مع أصدقائك عبر الرسائل واللحظات المشتركة.', 'دردشة', 'رسائل'],
    ['مكالمات الفيديو', 'التقِ وجهًا لوجه من أي مكان بمكالمة فيديو بسيطة.', 'فيديو', 'مكالمات'],
    ['القصص', 'شارك الصور واللحظات القصيرة مع مجتمعك.', 'مشاركة', 'قصص'],
    ['المجموعات', 'اجمع أصدقاءك في محادثة مشتركة.', 'دردشة', 'مجموعات'],
    ['المجتمعات', 'أنشئ مساحة للتواصل بين الأشخاص وصناع المحتوى.', 'مجتمع', 'مبدعون']
  ]
};

const kinds: Kind[] = ['chat', 'call', 'reels'];

function CardVisual({ lang, index }: { lang: Lang; index: number }) {
  const Icon = index === 3 ? Users : MessageCircle;
  return <div className={'stack-visual stack-visual-' + index} aria-hidden="true">
    <div className="stack-orbit stack-orbit-one"/><div className="stack-orbit stack-orbit-two"/>
    {index < 3 ? <div className="stack-phone"><Device lang={lang} kind={kinds[index]}/></div>
      : <div className="stack-group-art">
        <div className="stack-group-icon"><Icon size={40}/></div>
        {[MessageCircle, Video, Users].map((ItemIcon, i) => <div className="stack-group-line" key={i}><ItemIcon size={17}/><span/><i/></div>)}
      </div>}
  </div>;
}

function StackCard({ lang, index, marker, nextMarker }: {
  lang: Lang; index: number; marker: RefObject<HTMLDivElement | null>; nextMarker: RefObject<HTMLDivElement | null>
}) {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: nextMarker, offset: ['start 85%', 'start 105px'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, .96]);
  const tilt = useTransform(scrollYProgress, [0, 1], [0, index % 2 ? .7 : -.7]);
  const [title, description, tag, secondTag] = features[lang][index];
  return <>
    <div className="stack-marker" ref={marker} aria-hidden="true"/>
    <article className="stack-card" style={{ top: reduced ? 'auto' : `calc(94px + ${index * 8}px)`, zIndex: index + 1, position: reduced ? 'relative' : 'sticky' }}>
      <motion.div className="stack-card-inner" style={{ scale: reduced || index === 4 ? 1 : scale, rotate: reduced || index === 4 ? 0 : tilt }}>
        <CardVisual lang={lang} index={index}/>
        <div className="stack-copy" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          <span className="stack-number">0{index + 1} / 05</span>
          <h3>{title}</h3><p>{description}</p>
          <div className="stack-tags"><span>{tag}</span><span>{secondTag}</span></div>
          <a className="stack-link" href={`/${lang}/users`} aria-label={`${title} — ${content[lang].nav[0]}`}><ArrowUpRight size={21}/></a>
        </div>
      </motion.div>
    </article>
  </>;
}

export function StackedFeatures({ lang }: { lang: Lang }) {
  const markers = useMemo(() => Array.from({ length: 5 }, () => createRef<HTMLDivElement>()), []);
  return <div className="feature-stack">
    {markers.map((marker, index) => <StackCard key={index} lang={lang} index={index} marker={marker} nextMarker={markers[Math.min(index + 1, 4)]}/>)}
  </div>;
}
