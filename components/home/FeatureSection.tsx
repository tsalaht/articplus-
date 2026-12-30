import { FeatureWalkthrough } from '@/components/FeatureWalkthrough';
import { Reveal, WordReveal } from '@/components/Motion';
import { content, type Lang } from '@/lib/content';

export function FeatureSection({ lang }: { lang: Lang }) {
  const c = content[lang], h = c.home;
  return (
    <section id="features" className="template-stats">
      <FeatureWalkthrough lang={lang} heading={<Reveal><div className="section-heading"><div className="eyebrow light-label">ARTIC PLUS</div><h2><WordReveal text={c.pages[0][1]}/></h2><p>{h.missionSub}</p></div></Reveal>}/>
    </section>
  );
}
