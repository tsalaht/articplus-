import { JoinSection as SharedJoin } from '@/components/audience/JoinSection';
import { type Lang } from '@/lib/content';
import { pageContent } from '../content';

export function JoinSection({ lang }: { lang: Lang }) {
  const [, , , , , fields, closing] = pageContent[lang];
  return <SharedJoin lang={lang} audience="collaboration" fields={fields} closing={closing}/>;
}
