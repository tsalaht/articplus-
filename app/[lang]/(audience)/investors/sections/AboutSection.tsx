import { AboutSection as SharedAbout } from '@/components/audience/AboutSection';
import { type Lang } from '@/lib/content';
import { pageContent } from '../content';

export function AboutSection({ lang }: { lang: Lang }) {
  const [, , sub, about] = pageContent[lang];
  return <SharedAbout lang={lang} text={about} sub={sub}/>;
}
