import { type Lang } from '@/lib/content';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { OffersSection } from './sections/OffersSection';
import { JoinSection } from './sections/JoinSection';

export default async function Page({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return <main>
    <HeroSection lang={lang}/>
    <AboutSection lang={lang}/>
    <OffersSection lang={lang}/>
    <JoinSection lang={lang}/>
  </main>;
}
