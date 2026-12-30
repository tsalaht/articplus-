import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/Motion';
import { content, type Lang } from '@/lib/content';

export function CommunitySection({ lang }: { lang: Lang }) {
  const c = content[lang], h = c.home;
  return (
      <section className="section community-section">
        <Reveal><div className="section-heading"><div className="eyebrow light-label"><span className="label-line"/>ARTIC PLUS</div><h2>{h.partners}</h2></div></Reveal>
        <div className="community-grid">
          <Reveal><article className="community-card"><span className="index">01</span><h3>{h.press}</h3><p>{lang === 'ar' ? 'ستظهر التقارير هنا عند نشرها.' : lang === 'fr' ? 'Les reportages seront présentés ici dès leur publication.' : 'Press reports will appear here when available.'}</p></article></Reveal>
          <Reveal delay={.08}><article className="community-card"><span className="index">02</span><h3>{c.nav[4]}</h3><p>{c.pages[4][2]}</p><Link className="text-link" href={`/${lang}/collaboration`}>{h.partnerCta}<ArrowUpRight size={16}/></Link></article></Reveal>
        </div>
      </section>
  );
}
