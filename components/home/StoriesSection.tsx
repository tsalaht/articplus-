import { Reveal, WordReveal } from '@/components/Motion';
import { StoryBento } from '@/components/StoryBento';
import { content, type Lang } from '@/lib/content';

export function StoriesSection({ lang }: { lang: Lang }) {
  const c = content[lang], h = c.home;
  const storyLabel = ({ en: 'Stories', fr: 'Stories', ar: 'القصص' })[lang];
  return (
    <section className="template-stories">
      <Reveal><div className="section-heading"><div className="eyebrow light-label">{storyLabel}</div><h2><WordReveal text={h.stories[2][0]}/></h2><p>{h.stories[2][1]}</p></div></Reveal>
      <Reveal distance={32}><StoryBento lang={lang}/></Reveal>
    </section>
  );
}
