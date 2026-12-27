import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { Footer, Header } from '@/components/ui';
import { ProductStage, type Kind } from '@/components/Product';
import { Entrance, Reveal, ScrollStage, WordReveal } from '@/components/Motion';
import { ScrollOfferRows } from '@/components/ScrollExperience';
import WaitlistForm from '@/components/WaitlistForm';
import { content, slugs, type Lang } from '@/lib/content';

export const dynamicParams = false;
export const generateStaticParams = () => slugs.map(audience => ({ audience }));

export default async function AudiencePage({ params }: { params: Promise<{ lang: string; audience: string }> }) {
  const { lang, audience } = await params as { lang: Lang; audience: (typeof slugs)[number] };
  const i = slugs.indexOf(audience);
  if (i < 0 || !content[lang]) notFound();
  const c = content[lang];
  const [eyebrow, title, sub, about, offers, extra, closing] = c.pages[i];
  const kind: Kind = (['chat','reels','chat','call','call'] as const)[i];
  return <>
    <Header lang={lang} path={`/${audience}`}/>
    <main>
      <div className="hero audience-hero"><div className="hero-grid">
        <div className="hero-copy"><Entrance delay={.1} y={16}><div className="eyebrow"><span className="pulse-dot"/>{eyebrow}</div></Entrance><h1><WordReveal text={title} mount/></h1><Entrance delay={.5}><p>{sub}</p></Entrance><Entrance delay={.7}><div className="hero-actions"><a href="#join" className="button primary">{c.cta}<ArrowUpRight size={18}/></a></div></Entrance></div>
        <ScrollStage><ProductStage lang={lang} initial={kind} spreadOnScroll/></ScrollStage>
      </div></div>
      <section className="section about-section"><Reveal><div className="eyebrow light-label"><span className="label-line"/>{c.about}</div><h2><WordReveal text={about.startsWith('[') ? sub : about}/></h2></Reveal></section>
      <section className="section offers"><Reveal><div className="section-heading"><div className="eyebrow light-label"><span className="label-line"/>{c.offer}</div><h2><WordReveal text={c.offer}/></h2></div></Reveal>
        <ScrollOfferRows lang={lang} offers={offers}/>
      </section>
      <section id="join" className="section join-section"><Reveal><div className="eyebrow"><span className="pulse-dot"/>ARTIC PLUS</div><h2>{c.form}</h2><p>{closing}</p></Reveal>
        <Reveal><WaitlistForm audience={audience} fields={[c.name,c.email,...extra]} consent={c.consent} send={c.send} ok={c.ok} err={c.err}/></Reveal>
      </section>
    </main><Footer lang={lang}/>
  </>;
}
