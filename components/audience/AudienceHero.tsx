import { ArrowUpRight } from 'lucide-react';
import { ProductStage, type Kind } from '@/components/Product';
import { content, type Lang } from '@/lib/content';

export function AudienceHero({ lang, eyebrow, title, sub, kind }: {
  lang: Lang; eyebrow: string; title: string; sub: string; kind: Kind
}) {
  return <div className="hero audience-hero"><div className="hero-grid relative grid items-center">
    <div className="hero-copy relative z-[2]">
      <div className="eyebrow"><span className="pulse-dot"/>{eyebrow}</div>
      <h1>{title}</h1><p>{sub}</p>
      <div className="hero-actions"><a href="#join" className="button primary">{content[lang].cta}<ArrowUpRight size={18}/></a></div>
    </div>
    <div className="stage relative min-w-0"><ProductStage lang={lang} initial={kind} spreadOnScroll/></div>
  </div></div>;
}
