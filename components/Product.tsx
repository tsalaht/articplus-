'use client';
import { useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Camera, Check, MessageCircle, Play, Video, Volume2, Wifi, BatteryFull, Phone as PhoneIcon, Mic, Send } from 'lucide-react';
import { content, type Lang } from '@/lib/content';

export type Kind = 'overview' | 'chat' | 'call' | 'reels';
const labels = {
  en: ['Messages', 'Video calls', 'Stories'], fr: ['Messages', 'Appels vidéo', 'Stories'], ar: ['الرسائل', 'مكالمات الفيديو', 'القصص']
};
const icons = [MessageCircle, Video, Play];
const kinds: Kind[] = ['chat', 'call', 'reels'];

function Sphere() {
  const lines: { d: string; opacity: number }[] = [];
  const project = (lat: number, lon: number) => {
    const x = Math.cos(lat) * Math.sin(lon), y = Math.sin(lat), z = Math.cos(lat) * Math.cos(lon);
    const yy = y * .91 - z * .41, zz = y * .41 + z * .91;
    return [250 + (x * .96 - yy * .28) * 206, 250 + (x * .28 + yy * .96) * 206, zz];
  };
  const path = (points: number[][]) => points.map(([x,y],i) => (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1)).join(' ');
  for (let j = -78; j <= 78; j += 6) {
    const p = Array.from({length: 121}, (_,i) => project(j*Math.PI/180, -Math.PI/2 + i*Math.PI/120));
    lines.push({ d: path(p), opacity: .26 });
  }
  for (let j = -90; j <= 90; j += 6) {
    const p = Array.from({length: 81}, (_,i) => project(-Math.PI/2 + i*Math.PI/80, j*Math.PI/180));
    lines.push({ d: path(p), opacity: .23 });
  }
  return <svg className="sphere" viewBox="0 0 500 500" aria-hidden="true">
    <defs>
      <radialGradient id="orbFill" cx="30%" cy="24%" r="78%"><stop stopColor="#8bceff"/><stop offset=".23" stopColor="#037fe1"/><stop offset=".57" stopColor="#7b00a8"/><stop offset=".84" stopColor="#3c105f"/><stop offset="1" stopColor="#140a33"/></radialGradient>
      <linearGradient id="orbLine" x2="1" y2="1"><stop stopColor="#9ddcff"/><stop offset=".5" stopColor="#cfc9e8"/><stop offset="1" stopColor="#e900cb"/></linearGradient>
    </defs>
    <circle cx="250" cy="250" r="206" fill="url(#orbFill)"/>
    <g fill="none" stroke="url(#orbLine)" strokeWidth=".85">{lines.map((l,i) => <path key={i} d={l.d} opacity={l.opacity}/>)}</g>
    <circle cx="250" cy="250" r="206" fill="none" stroke="#c5a5ff" strokeOpacity=".55"/>
  </svg>;
}

export function Device({ lang, kind }: { lang: Lang; kind: Kind }) {
  const p = content[lang].phone;
  return <div className="device" aria-hidden="true">
    <div className="device-screen">
      <div className="status"><b>9:41</b><span><Wifi size={12}/><BatteryFull size={16}/></span></div>
      <div className="island"/>
      {kind === 'overview' && <>
        <div className="device-head"><div className="mini-avatar">Y</div><div><b>Yasmine</b><small><i/> {p.online}</small></div><MessageCircle size={17}/></div>
        <div className="device-summary"><small>{labels[lang][0]}</small><strong>{lang === 'ar' ? 'المحادثات' : lang === 'fr' ? 'Conversations' : 'Conversations'}</strong>
          <div className="device-bars">{[35,55,42,70,50,82,62,90,72,98].map((v,i) => <i key={i} style={{height: v+'%'}}/>)}</div>
        </div>
        <div className="device-recent"><b>{lang === 'ar' ? 'الأخيرة' : lang === 'fr' ? 'Récents' : 'Recent'}</b>
          {['Karim','Salma','Yasmine'].map((n,i) => <div key={n}><span className="mini-avatar">{n[0]}</span><span><b>{n}</b><small>{labels[lang][i]}</small></span></div>)}
        </div>
      </>}
      {kind === 'chat' && <>
        <div className="device-head"><div className="mini-avatar">Y</div><div><b>Yasmine</b><small><i/> {p.online}</small></div><Video size={17}/></div>
        <div className="messages">{p.msgs.map((m,i) => <div className={i%2 ? 'bubble mine' : 'bubble'} key={m}>{m}</div>)}</div>
        <div className="device-input">{p.input}<Send size={14}/></div>
      </>}
      {kind === 'call' && <div className="call-screen"><div className="call-avatar">{p.caller[0]}</div><b>{p.caller}</b><small>04:12</small><div className="call-controls"><Mic/><Video/><PhoneIcon/></div></div>}
      {kind === 'reels' && <div className="reels-screen"><div className="reel-sun"/><div className="reel-hills"/><div className="reel-caption"><b>@salma.creates</b><small>{p.reel}</small></div><Volume2 size={16}/></div>}
      <div className="home-bar"/>
    </div>
  </div>;
}

export function ProductStage({ lang, initial = 'overview', spreadOnScroll = false }: { lang: Lang; initial?: Kind; spreadOnScroll?: boolean }) {
  const [kind, setKind] = useState<Kind>(initial);
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 65%', 'end start'] });
  const leftSpread = useTransform(scrollYProgress, [0, 1], ['0%', '-65%']);
  const rightSpread = useTransform(scrollYProgress, [0, 1], ['0%', '65%']);
  return <div className="product-stage">
    <div className="stage-art" ref={ref}>
      <div className="stage-arch" aria-hidden="true"/>
      <motion.div className="device-float">
        <AnimatePresence mode="wait" initial={false}><motion.div key={kind} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{duration: .22}}><Device lang={lang} kind={kind}/></motion.div></AnimatePresence>
      </motion.div>
      <motion.div className="float-note" style={{ x: spreadOnScroll && !reduced ? rightSpread : 0 }} initial={reduced ? false : {opacity: 0}} animate={{opacity: 1, y: reduced || !visible ? 0 : [0, -10, 0]}} transition={{opacity: {duration: .8, delay: .6}, y: {duration: 3.4, repeat: visible && !reduced ? Infinity : 0, ease: [.45,0,.55,1]}}}>
        <span className="note-icon"><Video size={19}/></span><span><b>{labels[lang][1]}</b><small><i/> {content[lang].phone.online}</small></span>
      </motion.div>
      <motion.div className="stage-card stage-message" style={{ x: spreadOnScroll && !reduced ? leftSpread : 0 }} initial={reduced ? false : {opacity: 0}} animate={{opacity: 1, y: reduced || !visible ? 0 : [0,12,0]}} transition={{opacity: {duration: .8, delay: .5}, y: {duration: 3.4, repeat: visible && !reduced ? Infinity : 0, ease: [.45,0,.55,1]}}}>
        <span className="stage-card-icon"><MessageCircle size={20}/></span><span><b>{labels[lang][0]}</b><small>{content[lang].phone.msgs[0]}</small></span>
      </motion.div>
      <motion.div className="stage-card stage-story" style={{ x: spreadOnScroll && !reduced ? leftSpread : 0 }} initial={reduced ? false : {opacity: 0}} animate={{opacity: 1, y: reduced || !visible ? 0 : [0,10,0]}} transition={{opacity: {duration: .8, delay: .7}, y: {duration: 3.4, repeat: visible && !reduced ? Infinity : 0, ease: [.45,0,.55,1]}}}>
        <span className="stage-card-icon"><Play size={20}/></span><span><b>{labels[lang][2]}</b><small>{content[lang].phone.reel}</small></span>
      </motion.div>
      <motion.div className="stage-card stage-community" style={{ x: spreadOnScroll && !reduced ? rightSpread : 0 }} initial={reduced ? false : {opacity: 0}} animate={{opacity: 1, y: reduced || !visible ? 0 : [0,-12,0]}} transition={{opacity: {duration: .8, delay: .65}, y: {duration: 3.4, repeat: visible && !reduced ? Infinity : 0, ease: [.45,0,.55,1]}}}>
        <span className="stage-card-icon"><MessageCircle size={20}/></span><span><b>{lang === 'ar' ? 'المجتمع' : lang === 'fr' ? 'Communauté' : 'Community'}</b><small>ARTIC PLUS</small></span>
      </motion.div>
    </div>
    <div className="stage-tabs" aria-label={lang === 'ar' ? 'معاينة' : 'Product preview'}>
      {kinds.map((k,i) => { const Icon = icons[i]; return <button key={k} type="button" className={kind === k ? 'selected' : ''} aria-pressed={kind === k} onClick={() => setKind(k)}><Icon size={15}/><span>{labels[lang][i]}</span></button>; })}
    </div>
  </div>;
}

export function CardArt({ index }: { index: number }) {
  const Icon = [MessageCircle, Video, Play, ArrowUpRight, Camera][index % 5];
  if (index < 3) return <div className={`card-art art-${index}`} aria-hidden="true">
    <div className="art-ring ring-one"/><div className="art-ring ring-two"/>
    {index === 0 && <div className="art-chat"><span/><span/><span/></div>}
    {index === 1 && <div className="art-call"><div className="art-person">Y</div><div className="art-call-controls"><Mic/><Video/><PhoneIcon/></div></div>}
    {index === 2 && <div className="art-story"><div className="art-sun"/><div className="art-hill"/><Play fill="currentColor"/></div>}
  </div>;
  return <div className={`card-art art-${index % 5}`} aria-hidden="true"><div className="art-ring ring-one"/><div className="art-ring ring-two"/><div className="art-core"><Icon strokeWidth={1.6}/></div></div>;
}
