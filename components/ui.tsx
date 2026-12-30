'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X, Globe } from 'lucide-react';
import { content, langs, slugs, type Lang } from '@/lib/content';
import { Reveal } from './Motion';

function BrandMarkColor({ lang, onClick }: { lang: Lang; onClick?: () => void }) {
  return <Link href={`/${lang}`} className="brand inline-flex items-center whitespace-nowrap font-bold" onClick={onClick} aria-label="ARTIC PLUS home">
    <Image src="/brand/artic-symbol-color.png" alt="" width={40} height={40} priority/>
    <span>ARTIC PLUS</span>
  </Link>;
}
function BrandMarkWhite({ lang, onClick }: { lang: Lang; onClick?: () => void }) {
  return <Link href={`/${lang}`} className="brand inline-flex items-center whitespace-nowrap font-bold" onClick={onClick} aria-label="ARTIC PLUS home">
    <Image src="/brand/artic-symbol-white.png" alt="" width={40} height={40} priority/>
    <span>ARTIC PLUS</span>
  </Link>;
}

export function Header({ lang }: { lang: Lang }) {
  const c = content[lang];
  const pathname = usePathname();
  const path = pathname.split('/').slice(2).join('/');
  const pagePath = path ? `/${path}` : '';
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="header-inner flex items-center justify-between">
      <BrandMarkColor lang={lang} onClick={() => setOpen(false)}/>
      <nav className={open ? 'main-nav open' : 'main-nav'} aria-label="Main navigation">
        {c.nav.map((n,i) => <Link key={n} href={`/${lang}/${slugs[i]}`} prefetch={true} aria-current={path === slugs[i] ? 'page' : undefined} onClick={() => setOpen(false)}>{n}</Link>)}
      </nav>
      <div className="header-actions">
        <details className="language"><summary aria-label="Language"><Globe size={16}/>{lang.toUpperCase()}<ChevronDown size={13}/></summary><div>{langs.map(l => <Link key={l} href={`/${l}${pagePath}`} aria-current={l === lang ? 'true' : undefined}>{({en:'English',ar:'العربية',fr:'Français'})[l]}</Link>)}</div></details>
        <Link className="header-cta" href={`/${lang}/users#join`}>{c.join}<ArrowUpRight size={16}/></Link>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      </div>
    </div>
  </header>;
}

export function Footer({ lang }: { lang: Lang }) {
  const c = content[lang];
  return <footer className="site-footer"><div className="footer-inner">
    <BrandMarkWhite lang={lang}/>
    <nav>{c.nav.map((n,i) => <Link key={n} href={`/${lang}/${slugs[i]}`}>{n}</Link>)}</nav>
    <p>© 2026 ARTIC PLUS. {c.rights}</p>
  </div><Reveal distance={60}><div className="footer-wordmark" aria-hidden="true">ARTIC PLUS</div></Reveal></footer>;
}
