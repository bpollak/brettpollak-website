import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { newsletterEditions, editionDate } from '@/lib/editions';
import { newsletterForWeb, renderMarkdown } from '@/lib/markdown';
import EditionPage from '@/components/EditionPage';

export const dynamicParams = false;
export function generateStaticParams() { return newsletterEditions.map(edition => ({ date: edition.isoDate })); }
export async function generateMetadata({ params }: { params: Promise<{ date: string }> }): Promise<Metadata> {
  const { date } = await params;
  if (!newsletterEditions.some(edition => edition.isoDate === date)) notFound();
  const title = `UC San Diego AI Weekly · ${editionDate(date)}`;
  const description = 'Campus AI tool updates, TritonAI news, and training opportunities for this edition.';
  const url = `https://brettcpollak.com/ucsd-ai-news/${date}`;
  // Share previews use the newsletter's own card rather than the site-wide one.
  const image = { url: '/ucsd-ai-news-og.png', width: 1200, height: 630, alt: 'UC San Diego AI weekly updates and TritonAI platform notes' };
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title: `${title} | Brett Pollak`, description, url, siteName: 'Brett Pollak', type: 'article', publishedTime: date, images: [image] },
    twitter: { card: 'summary_large_image', title: `${title} | Brett Pollak`, description, images: [image.url] },
  };
}
export default async function NewsletterEdition({ params }: { params: Promise<{ date: string }> }) {
  const { date } = await params;
  const edition = newsletterEditions.find(edition => edition.isoDate === date);
  if (!edition) notFound();
  return <EditionPage kind="ucsd-ai-news" date={date} dates={newsletterEditions.map(edition => edition.isoDate)} html={renderMarkdown(newsletterForWeb(edition.raw))} />;
}
