import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { digestEditions, editionDate } from '@/lib/editions';
import { linkDigestHeadlines, renderMarkdown, sanitizePublicDigest } from '@/lib/markdown';
import EditionPage from '@/components/EditionPage';

export const dynamicParams = false;
export function generateStaticParams() { return digestEditions.map(day => ({ date: day.isoDate })); }
export async function generateMetadata({ params }: { params: Promise<{ date: string }> }): Promise<Metadata> {
  const { date } = await params;
  const day = digestEditions.find(day => day.isoDate === date);
  if (!day) notFound();
  const title = `AI Digest · ${editionDate(date)}`;
  const description = day.headlines.slice(0, 3).join('; ');
  const url = `https://brettcpollak.com/ai-digest/${date}`;
  // Share previews use the digest's own card rather than the site-wide one.
  const image = { url: '/ai-digest-og.png', width: 1200, height: 630, alt: 'AI Digest: the daily AI briefing for higher education technology' };
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title: `${title} | Brett Pollak`, description, url, siteName: 'Brett Pollak', type: 'article', publishedTime: date, images: [image] },
    twitter: { card: 'summary_large_image', title: `${title} | Brett Pollak`, description, images: [image.url] },
  };
}
export default async function DigestEdition({ params }: { params: Promise<{ date: string }> }) {
  const { date } = await params;
  const day = digestEditions.find(day => day.isoDate === date);
  if (!day) notFound();
  return <EditionPage kind="ai-digest" date={date} dates={digestEditions.map(day => day.isoDate)} html={renderMarkdown(sanitizePublicDigest(linkDigestHeadlines(day.raw)))} />;
}
