import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Footer, Header } from '@/components/ui';
import { ProductStage } from '@/components/Product';
import { Entrance, Reveal, ScrollStage, WordReveal } from '@/components/Motion';
import { ScrollMarquee } from '@/components/ScrollExperience';
import { AudienceOrbit } from '@/components/AudienceOrbit';
import { TemplateFeatures } from '@/components/TemplateFeatures';
import { content, slugs, type Lang } from '@/lib/content';

export default async function Home({ params }: { params: Promise<{ lang: Lang }> }) {
  const lang = (await params).lang;
  const c = content[lang], h = c.home;
  return <>
    <Header lang={lang}/>
    <main>
      <div className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <Entrance delay={.1} y={16}><div className="eyebrow"><span className="pulse-dot"/>{h.eyebrow}</div></Entrance>
            <h1><WordReveal text={h.title} mount/></h1>
            <Entrance delay={.5}><p>{h.sub}</p></Entrance>
            <Entrance delay={.7}><div className="hero-actions"><Link href={`/${lang}/users#join`} className="button primary">{c.cta}<ArrowUpRight size={18}/></Link>
              <Link href={`/${lang}/collaboration`} className="button secondary">{h.partnerCta}</Link></div></Entrance>
          </div>
          <ScrollStage><ProductStage lang={lang} spreadOnScroll/></ScrollStage>
        </div>
        <div className="hero-bottom"><a href="#features"><ArrowDown size={15}/>{lang === 'ar' ? 'اكتشف المزيد' : lang === 'fr' ? 'Découvrir' : 'Scroll to explore'}</a><span>ARTIC PLUS / 01</span></div>
      </div>
      <ScrollMarquee lang={lang}/>
      <TemplateFeatures lang={lang}/>
      <section id="orbit" className="section audiences">
        <Reveal><div className="section-heading"><div className="eyebrow light-label"><span className="label-line"/>ARTIC PLUS</div><h2>{h.orbit}</h2></div></Reveal>
        <AudienceOrbit lang={lang}/>
      </section>
      <section className="section community-section">
        <Reveal><div className="section-heading"><div className="eyebrow light-label"><span className="label-line"/>ARTIC PLUS</div><h2>{h.partners}</h2></div></Reveal>
        <div className="community-grid">
          <Reveal><article className="community-card"><span className="index">01</span><h3>{h.press}</h3><p>{lang === 'ar' ? 'ستظهر التقارير هنا عند نشرها.' : lang === 'fr' ? 'Les reportages seront présentés ici dès leur publication.' : 'Press reports will appear here when available.'}</p></article></Reveal>
          <Reveal delay={.08}><article className="community-card"><span className="index">02</span><h3>{c.nav[4]}</h3><p>{c.pages[4][2]}</p><Link className="text-link" href={`/${lang}/collaboration`}>{h.partnerCta}<ArrowUpRight size={16}/></Link></article></Reveal>
        </div>
      </section>
      <section className="section closing"><Reveal><h2>{h.end}</h2><Link href={`/${lang}/users#join`} className="button primary">{c.cta}<ArrowUpRight size={18}/></Link></Reveal></section>
    </main>
    <Footer lang={lang}/>
  </>;
}
