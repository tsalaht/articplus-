import { AudienceHero } from '@/components/audience/AudienceHero';
import { type Lang } from '@/lib/content';
import { pageContent } from '../content';

export function HeroSection({ lang }: { lang: Lang }) {
  const [eyebrow, title, sub] = pageContent[lang];
  return <AudienceHero lang={lang} eyebrow={eyebrow} title={title} sub={sub} kind="reels"/>;
}
