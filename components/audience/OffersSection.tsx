import { Reveal, WordReveal } from '@/components/Motion';
import { ScrollOfferRows } from '@/components/ScrollExperience';
import { content, type Lang } from '@/lib/content';

export function OffersSection({ lang, offers }: { lang: Lang; offers: [string, string][] }) {
  const label = content[lang].offer;
  return <section className="section offers"><Reveal><div className="section-heading">
    <div className="eyebrow light-label"><span className="label-line"/>{label}</div>
    <h2><WordReveal text={label}/></h2>
  </div></Reveal><ScrollOfferRows lang={lang} offers={offers}/></section>;
}
