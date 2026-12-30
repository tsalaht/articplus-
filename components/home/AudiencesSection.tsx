import { Reveal } from '@/components/Motion';
import { AudienceOrbit } from '@/components/AudienceOrbit';
import { content, type Lang } from '@/lib/content';

export function AudiencesSection({ lang }: { lang: Lang }) {
  const h = content[lang].home;
  return (
      <section id="orbit" className="section audiences">
        <Reveal><div className="section-heading"><div className="eyebrow light-label"><span className="label-line"/>ARTIC PLUS</div><h2>{h.orbit}</h2></div></Reveal>
        <AudienceOrbit lang={lang}/>
      </section>
  );
}
