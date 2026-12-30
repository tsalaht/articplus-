import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { ProductStage } from '@/components/Product';
import { Entrance, ScrollStage, WordReveal } from '@/components/Motion';
import { content, type Lang } from '@/lib/content';

export function HomeHero({ lang }: { lang: Lang }) {
  const c = content[lang], h = c.home;
  return (
      <div className="hero">
        <div className="hero-grid relative grid items-center">
          <div className="hero-copy relative z-[2]">
            <Entrance delay={.1} y={16}><div className="eyebrow"><span className="pulse-dot"/>{h.eyebrow}</div></Entrance>
            <h1><WordReveal text={h.title} mount/></h1>
            <Entrance delay={.5}><p>{h.sub}</p></Entrance>
            <Entrance delay={.7}><div className="hero-actions"><Link href={`/${lang}/users#join`} className="button primary">{c.cta}<ArrowUpRight size={18}/></Link>
              <Link href={`/${lang}/collaboration`} className="button secondary">{h.partnerCta}</Link></div></Entrance>
          </div>
          <ScrollStage><ProductStage lang={lang} spreadOnScroll/></ScrollStage>
        </div>
        <div className="hero-bottom relative flex items-center justify-between"><a href="#features"><ArrowDown size={15}/>{lang === 'ar' ? 'اكتشف المزيد' : lang === 'fr' ? 'Découvrir' : 'Scroll to explore'}</a><span>ARTIC PLUS / 01</span></div>
      </div>
  );
}
