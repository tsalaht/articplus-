import Link from 'next/link';
import { ArrowUpRight, MessageCircle, Video, Play } from 'lucide-react';
import { Device } from '@/components/Product';
import { Reveal, WordReveal } from '@/components/Motion';
import { content, type Lang } from '@/lib/content';

export function OverviewSection({ lang }: { lang: Lang }) {
  const c = content[lang];
  const icons = [MessageCircle, Video, Play];
  return (
    <section className="template-overview">
      <Reveal distance={60} className="overview-visual"><div className="template-phone"><Device lang={lang} kind="chat"/></div></Reveal>
      <Reveal delay={.15} className="overview-copy"><div className="eyebrow light-label">{c.offer}</div><h2><WordReveal text={c.pages[0][1]}/></h2><p>{c.pages[0][2]}</p>
        <div className="overview-list">{c.pages[0][4].map(([title,body],i) => { const Icon = icons[i]; return <Reveal key={title} delay={.2+i*.1}><div className="overview-item"><span><Icon size={19}/></span><div><b>{title}</b><p>{body}</p></div></div></Reveal>; })}</div>
        <Link href={`/${lang}/users`} className="button primary">{c.nav[0]}<ArrowUpRight size={16}/></Link>
      </Reveal>
    </section>
  );
}
