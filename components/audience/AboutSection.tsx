import { Reveal, WordReveal } from '@/components/Motion';
import { content, type Lang } from '@/lib/content';

export function AboutSection({ lang, text, sub }: { lang: Lang; text: string; sub: string }) {
  return <section className="section about-section"><Reveal>
    <div className="eyebrow light-label"><span className="label-line"/>{content[lang].about}</div>
    <h2><WordReveal text={text.startsWith('[') ? sub : text}/></h2>
  </Reveal></section>;
}
