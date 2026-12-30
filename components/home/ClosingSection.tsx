import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/Motion';
import { content, type Lang } from '@/lib/content';

export function ClosingSection({ lang }: { lang: Lang }) {
  const c = content[lang], h = c.home;
  return (
      <section className="section closing"><Reveal><h2>{h.end}</h2><Link href={`/${lang}/users#join`} className="button primary">{c.cta}<ArrowUpRight size={18}/></Link></Reveal></section>
  );
}
