import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ProductStage } from '@/components/Product';
import { Reveal, WordReveal } from '@/components/Motion';
import { content, type Lang } from '@/lib/content';

export function CreatorSection({ lang }: { lang: Lang }) {
  const c = content[lang];
  return (
    <section className="template-creator">
      <Reveal><div className="section-heading"><div className="eyebrow light-label">{c.pages[1][0]}</div><h2><WordReveal text={c.pages[1][1]}/></h2><p>{c.pages[1][2]}</p></div></Reveal>
      <Reveal distance={50}><div className="creator-stage"><ProductStage lang={lang}/></div></Reveal>
      <Link href={`/${lang}/influentials`} className="button primary">{c.nav[1]}<ArrowUpRight size={16}/></Link>
    </section>
  );
}
