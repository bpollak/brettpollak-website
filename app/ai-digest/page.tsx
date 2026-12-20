import EditionIndexSchema from '@/components/EditionIndexSchema';
import type { Metadata } from 'next';
import Link from 'next/link';
import { digestEditions, editionDate } from '@/lib/editions';
import { weeklyAiDigestData } from '@/lib/weeklyAiDigestData';
import { DIGEST_TAGS } from '@/lib/digestTags';
import SubscribeForm from '@/components/ai-digest/SubscribeForm';
import HashDetails from '@/components/HashDetails';

export const metadata: Metadata = {
  title: 'AI Digest — Curated AI Developments',
  description: 'An archive of daily AI briefings covering product launches, enterprise developments, and implications for higher education.',
  alternates: {
    canonical: 'https://brettcpollak.com/ai-digest',
    types: {
      'application/rss+xml': '/ai-digest/feed.xml',
    },
  },
  openGraph: {
    title: 'AI Digest | Curated AI Developments',
    description: 'Daily AI briefings covering product launches, enterprise developments, and implications for higher education.',
    url: 'https://brettcpollak.com/ai-digest',
    siteName: 'Brett Pollak',
    type: 'article',
    images: [
      {
        url: '/ai-digest-og.png',
        width: 1200,
        height: 630,
        alt: 'AI Digest: the daily AI briefing for higher education technology, with recent headlines',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Digest | Curated AI Developments',
    description: 'Daily AI briefings covering product launches, enterprise developments, and implications for higher education.',
    images: ['/ai-digest-og.png'],
  },
};

// The index shows the latest week in full; everything older collapses
// into a by-month archive so the page stays a fixed length however long the
// archive grows. Every edition keeps its own dated page and stays linked here.
const RECENT_EDITION_COUNT = 7;
const recentEditions = digestEditions.slice(0, RECENT_EDITION_COUNT);
const olderEditions = digestEditions.slice(RECENT_EDITION_COUNT);
const archiveMonths = [...olderEditions.reduce((months, edition) => {
  const key = edition.isoDate.slice(0, 7);
  months.set(key, [...(months.get(key) ?? []), edition]);
  return months;
}, new Map<string, typeof olderEditions>())].map(([key, editions]) => ({
  key,
  label: new Date(`${key}-01T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }),
  editions,
}));

export default function AiDigestPage() {
  return <main className="page-shell" id="main-content" tabIndex={-1}>
    <EditionIndexSchema path="ai-digest" title="AI Digest" dates={digestEditions.map(edition => edition.isoDate)} />
    <section className="page-hero">
      <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <p className="rule-label mb-5">AI Digest</p>
        <h1 className="page-title mb-6">Daily AI briefings</h1>
        <p className="page-intro">The AI news that matters to people who run technology in higher education — product launches, enterprise developments, and campus policy shifts, each with key takeaways and source links.</p>
        <p className="mt-6 text-sm text-body">{weeklyAiDigestData.weekLabel} · Published through {weeklyAiDigestData.publishedThrough}</p>
        <div className="mt-8"><SubscribeForm /></div>
      </div>
    </section>
    <section className="mx-auto max-w-6xl px-6 py-10">
      <h2 className="mb-4 text-3xl font-medium">How each edition is built</h2>
      <p className="mb-8 max-w-3xl leading-7 text-body">No feed reprints, no aggregator dumps. Every edition is assembled by an AI agent I built and operate, running the same pipeline every morning — with hard rules that keep it honest.</p>
      <div className="grid gap-5 md:grid-cols-2">
        <article className="editorial-panel border-l-signal-blue p-6">
          <p className="rule-label mb-3">Step 1 · Sources</p>
          <p className="leading-7 text-body">Each morning the pipeline scans roughly fifteen standing sources: AI labs and research groups (OpenAI, Google DeepMind, Hugging Face, AI2, arXiv), higher-education press (Inside Higher Ed, Higher Ed Dive, Campus Technology, EdTech Magazine, eCampus News, University Business, WCET), and targeted web searches for state and federal AI policy affecting universities.</p>
        </article>
        <article className="editorial-panel border-l-signal-gold p-6">
          <p className="rule-label mb-3">Step 2 · Selection rules</p>
          <p className="leading-7 text-body">The agent may only include articles published within the last seven days, carrying their original headline and a working source link. Anything already covered in a recent edition is rejected outright, as are marketing pages, product homepages, and paywalled links. If fewer than five stories clear the bar, the edition ships smaller rather than padded.</p>
        </article>
        <article className="editorial-panel border-l-signal-coral p-6">
          <p className="rule-label mb-3">Step 3 · The higher-ed lens</p>
          <p className="leading-7 text-body">Each selected story gets key takeaways written through an institutional lens: what it means for people who run technology at a college or university, with the sector-wide implication stated first and campus-specific notes kept to genuinely campus stories. The writing is done by models running on the <Link href="/ai-agent-architecture#models" className="font-semibold text-signal-blue underline underline-offset-4">UC San Diego TritonAI on-premises platform</Link>, with Z.ai GLM 5.3 as the primary reasoning model and open-weight fallbacks (GLM 5.3 Flash, DeepSeek V4 Flash) standing behind it.</p>
        </article>
        <article className="editorial-panel border-l-signal-green p-6">
          <p className="rule-label mb-3">Step 4 · Publishing</p>
          <p className="leading-7 text-body">The finished edition lands on this page automatically around 6:35 AM Pacific. Email subscribers get it the same morning through a direct Buttondown API integration: the edition is rendered as a styled HTML email — source link, linked headline, bulleted takeaways, and a read-the-full-story button per article — and queued for delivery the moment the web edition publishes, so the two never drift. The <Link href="/ai-agent-architecture" className="font-semibold text-signal-blue underline underline-offset-4">agent behind it</Link> is the same platform that powers the rest of this site&apos;s automation.</p>
        </article>
      </div>
    </section>
    <section className="mx-auto max-w-6xl px-6 py-10">
      <h2 className="mb-6 text-3xl font-medium">Browse by topic</h2>
      <div className="flex flex-wrap gap-2">
        {DIGEST_TAGS.map(tag => (
          <Link key={tag.slug} href={`/ai-digest/tag/${tag.slug}`} prefetch={false} className="rounded-full border border-line bg-white px-4 py-1.5 text-sm font-medium text-body transition-colors hover:border-signal-blue hover:text-ink">{tag.label}</Link>
        ))}
      </div>
    </section>
    <section className="mx-auto max-w-6xl px-6 py-10">
      <h2 className="mb-6 text-3xl font-medium">Recent editions</h2>
      <div className="space-y-5">{recentEditions.map(day => <article id={day.isoDate} key={day.isoDate} className="editorial-panel scroll-mt-24 p-6 md:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h3 className="text-2xl font-medium"><Link href={`/ai-digest/${day.isoDate}`} prefetch={false} className="text-signal-blue underline underline-offset-4">{editionDate(day.isoDate)}</Link></h3>
          <p className="text-sm text-muted">Headlines: {day.headlines.length}</p>
        </div>
        <ul className="mt-5 list-disc space-y-2 pl-5 text-body">{day.headlines.slice(0, 3).map(headline => <li key={headline} className="leading-7">{headline}</li>)}</ul>
        {day.headlines.length > 3 && <details className="mt-4"><summary className="cursor-pointer py-1 text-sm font-semibold text-signal-blue">More headlines ({day.headlines.length - 3})</summary><ul className="mt-3 list-disc space-y-2 pl-5 text-body">{day.headlines.slice(3).map(headline => <li key={headline}>{headline}</li>)}</ul></details>}
        <Link href={`/ai-digest/${day.isoDate}`} prefetch={false} className="button-secondary mt-5">Read edition<span className="sr-only"> for {editionDate(day.isoDate)}</span></Link>
      </article>)}</div>
    </section>
    {archiveMonths.length > 0 && <section id="archive" className="mx-auto max-w-6xl px-6 py-10">
      <h2 className="mb-3 text-3xl font-medium">Earlier editions</h2>
      <p className="mb-6 max-w-3xl leading-7 text-body">{olderEditions.length} earlier editions, grouped by month. Each date opens that morning&apos;s full briefing.</p>
      <div className="space-y-3">{archiveMonths.map(month => <HashDetails key={month.key} id={`archive-${month.key}`} label={`${month.label} · ${month.editions.length} ${month.editions.length === 1 ? 'edition' : 'editions'}`}>
        <ul className="divide-y divide-line">{month.editions.map(day => <li key={day.isoDate} id={day.isoDate} className="scroll-mt-24 py-3 first:pt-0 last:pb-0">
          <Link href={`/ai-digest/${day.isoDate}`} prefetch={false} className="inline-block py-0.5 font-semibold text-signal-blue underline underline-offset-4">{editionDate(day.isoDate)}</Link>
          {day.headlines[0] && <p className="mt-1 text-sm leading-6 text-body">{day.headlines[0]}{day.headlines.length > 1 ? ` · and ${day.headlines.length - 1} more` : ''}</p>}
        </li>)}</ul>
      </HashDetails>)}</div>
    </section>}
    <section aria-label="Related" className="mx-auto max-w-6xl px-6 pb-16">
      <p className="rule-label mb-4">The campus side of this</p>
      <p className="leading-7 text-body">
        The <Link href="/ucsd-ai-news" className="font-semibold text-signal-blue underline underline-offset-4">UC San Diego AI Weekly</Link> is the campus-internal companion to this digest: what&apos;s new in UCSD&apos;s supported AI tools, TritonAI platform updates, and upcoming staff trainings.
      </p>
    </section>
  </main>;
}
