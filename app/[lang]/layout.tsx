import { notFound } from 'next/navigation';
import { langs, type Lang } from '@/lib/content';
import { Header, Footer } from '@/components/ui';
import '../globals.css';

export const metadata = { title: 'ARTIC PLUS', icons: { icon: '/brand/favicon.png' } };
export const dynamicParams = false;
export const generateStaticParams = () => langs.map(lang => ({ lang }));

export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!langs.includes(lang as Lang)) notFound();
  return (
    <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&family=Montserrat:wght@400;500;600;700&display=swap" /></head>
      <body><Header lang={lang as Lang}/>{children}<Footer lang={lang as Lang}/></body>
    </html>
  );
}
