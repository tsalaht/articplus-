import { Reveal } from '@/components/Motion';
import WaitlistForm from '@/components/WaitlistForm';
import { content, type Lang, type AudienceSlug } from '@/lib/content';

export function JoinSection({ lang, audience, fields, closing }: {
  lang: Lang; audience: AudienceSlug; fields: string[]; closing: string
}) {
  const c = content[lang];
  return <section id="join" className="section join-section"><Reveal>
    <div className="eyebrow"><span className="pulse-dot"/>ARTIC PLUS</div><h2>{c.form}</h2><p>{closing}</p>
  </Reveal><Reveal><WaitlistForm audience={audience} fields={[c.name,c.email,...fields]}
    consent={c.consent} send={c.send} ok={c.ok} err={c.err}/></Reveal></section>;
}
