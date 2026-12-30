import { OffersSection as SharedOffers } from '@/components/audience/OffersSection';
import { type Lang } from '@/lib/content';
import { pageContent } from '../content';

export function OffersSection({ lang }: { lang: Lang }) {
  return <SharedOffers lang={lang} offers={pageContent[lang][4]}/>;
}
