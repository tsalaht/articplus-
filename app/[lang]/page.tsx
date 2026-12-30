import { HomeHero } from '@/components/home/HomeHero';
import { HomeTicker } from '@/components/home/HomeTicker';
import { ScrollMarquee } from '@/components/ScrollExperience';
import { FeatureSection } from '@/components/home/FeatureSection';
import { OverviewSection } from '@/components/home/OverviewSection';
import { StoriesSection } from '@/components/home/StoriesSection';
import { CreatorSection } from '@/components/home/CreatorSection';
import { AudiencesSection } from '@/components/home/AudiencesSection';
import { CommunitySection } from '@/components/home/CommunitySection';
import { ClosingSection } from '@/components/home/ClosingSection';
import { type Lang } from '@/lib/content';

export default async function Home({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return <>
    <main>
      <HomeHero lang={lang}/>
      <ScrollMarquee lang={lang}/>
      <div className="template-sections">
        <HomeTicker lang={lang}/>
        <FeatureSection lang={lang}/>
        <OverviewSection lang={lang}/>
        <StoriesSection lang={lang}/>
        <CreatorSection lang={lang}/>
      </div>
      <AudiencesSection lang={lang}/>
      <CommunitySection lang={lang}/>
      <ClosingSection lang={lang}/>
    </main>
  </>;
}
