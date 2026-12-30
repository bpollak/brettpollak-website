import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import localFont from 'next/font/local';
import styles from './home.module.css';
import { currentNow } from '@/lib/nowData';
import { updatesByArea } from '@/lib/homeUpdatesData';
import { mediaItems } from '@/lib/mediaData';
import mediaIconManifest from '@/lib/mediaIconManifest.json';
import SubscribeForm from '@/components/ai-digest/SubscribeForm';
import HarnessChatSpotlight from '@/components/HarnessChatSpotlight';
import { weeklyAiDigestData } from '@/lib/weeklyAiDigestData';
import { publicationInitials } from '@/lib/publicationInitials';
import { ucsdAiNewsletterData } from '@/lib/ucsdAiNewsletterData';

// Favicon tile for a row's destination, using the same manifest the media
// page uses (public/media-icons/, fetched by scripts/fetch-media-icons.mjs).
// Falls back to null so callers can render a monogram instead.
function iconForUrl(url: string): string | null {
  if (!url.startsWith('http')) return null;
  try {
    const host = new URL(url).hostname.replace(/^www\./, '');
    const file = (mediaIconManifest as Record<string, string>)[host];
    return file ? `/media-icons/${file}` : null;
  } catch {
    return null;
  }
}

export const metadata: Metadata = {
  // Kept under ~60 characters so search results show it whole; the full
  // tagline still leads the page as the H1 and the social-card titles below.
  title: {
    absolute: 'Brett Pollak | Technology leadership at UC San Diego',
  },
  alternates: {
    canonical: 'https://brettcpollak.com/',
    // Repeated here because this page's `alternates` replaces the root
    // layout's in Next's metadata merge — without it the home page loses
    // the site-wide feed autodiscovery links.
    types: {
      'application/rss+xml': [
        { url: '/media/feed.xml', title: 'Media & Appearances — Brett Pollak' },
        { url: '/ai-digest/feed.xml', title: 'AI Digest — Brett Pollak' },
        { url: '/ucsd-ai-news/feed.xml', title: 'UC San Diego AI Weekly Update' },
      ],
    },
  },
  openGraph: {
    title: 'Brett Pollak | Technology leadership at UC San Diego, and the apps I build outside it',
    description:
      'Technology leadership at UC San Diego, and the apps I build outside it — from institutional AI to independent iPhone apps.',
    url: 'https://brettcpollak.com/',
    siteName: 'Brett Pollak',
    type: 'profile',
    images: [
      {
        url: '/brett-pollak-og-card.png',
        width: 1200,
        height: 630,
        alt: 'Brett Pollak, Executive Director, IT Services at UC San Diego',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Brett Pollak | Technology leadership at UC San Diego, and the apps I build outside it',
    description:
      'Technology leadership at UC San Diego, and the apps I build outside it — from institutional AI to independent iPhone apps.',
    images: ['/brett-pollak-og-card.png'],
  },
};

const featuredWork = [
  {
    id: 'tritonai-harness',
    stepLabel: 'Desktop',
    status: 'Pilot',
    title: 'TritonAI Harness',
    summary: 'Choose a folder, compare drafts or summarize a spreadsheet. Check the result against the source files before keeping the changes.',
    href: '/tritongpt',
    linkLabel: 'See the Harness in action',
  },
  {
    id: 'tritonai-api',
    stepLabel: 'API',
    status: 'Production',
    title: 'TritonAI Gateway',
    summary: 'The Harness and campus applications use the Gateway to reach UC-hosted and approved cloud models. Each project has its own access and spending limits.',
    href: 'https://tritonai.ucsd.edu/developer-apis/index.html#api-gateway',
    linkLabel: 'Explore the Gateway',
  },
  {
    id: 'tritongpt',
    stepLabel: 'Chat',
    status: 'Production',
    title: 'TritonGPT',
    summary: 'Sign in with a campus account to ask questions, work with documents or open an assistant built for a specific university task.',
    href: 'https://tritonai.ucsd.edu/tritongpt/index.html',
    linkLabel: 'Explore TritonGPT',
  },
];

// Featured podcast episode, shown as a band under the hero. The band hides
// itself FEATURE_DAYS after `date`; the site rebuilds daily, so a stale
// "new episode" never lingers. The episode also lives in lib/mediaData.ts,
// which keeps it on /media and in the press list after the band is gone.
const FEATURE_DAYS = 90;
const featuredEpisode = {
  show: 'Campus Technology Insider',
  title: 'Supporting Citizen Developers and AI Innovation at UC San Diego',
  date: '2026-11-23',
  displayDate: 'November 23, 2026',
  minutes: 31,
  summary:
    'I talked with Rhea Kelly, editor-in-chief of Campus Technology, about running open-weight models on campus infrastructure, how the TritonAI Harness connects AI to campus data, and what changes when staff can build their own tools.',
  listenUrl: 'https://podcasts.apple.com/us/podcast/supporting-citizen-developers-and-ai-innovation-at-uc/id1521500107?i=1000803647358',
  episodeUrl: 'https://campustechnology.com/podcasts/2026/11/supporting-citizen-developers-and-ai-innovation-at-uc-san-diego.aspx',
  chapters: [
    { time: '01:50', title: 'Origins of TritonGPT' },
    { time: '10:47', title: 'TritonAI Harness explained' },
    { time: '13:51', title: 'Citizen development at scale' },
    { time: '26:36', title: 'Avoiding tool sprawl' },
  ],
};
const showFeaturedEpisode =
  Date.now() - Date.parse(`${featuredEpisode.date}T12:00:00Z`) < FEATURE_DAYS * 24 * 60 * 60 * 1000;

const featuredApps = [
  {
    title: 'Powder Rush Freeride',
    category: 'Snowboarding game',
    description: 'A free downhill snowboarding and skiing game for iPhone: carve six mountain trails, land tricks, race a ghost or a friend, and chase the weekly top 10.',
    latest: 'Version 1.0 now live in the U.S. App Store — six trails, skis or a snowboard, ghost racing and Game Center live races, and half-speed trick replays.',
    image: '/powder-rush-freeride-social.webp',
    imageAlt: 'Powder Rush Freeride social card: a snowboarder in an orange jacket carves through deep powder on a sunlit alpine slope.',
    href: '/products/powder-rush-freeride',
    appStoreUrl: 'https://apps.apple.com/us/app/powder-rush-freeride/id6852504880',
  },
  {
    title: 'Simple Sudoku',
    category: 'Puzzle game',
    description: 'A free, ad-free Sudoku app for iPhone and iPad: 10,000 puzzles stored on the device, from Easy to Expert, with hints that explain the logic and three themes.',
    latest: 'Version 1.2 now live in the U.S. App Store — iPad support with a side keypad or a keyboard, Coach that explains one mistake at a time, and a captioned offline tutorial.',
    image: '/simple-sudoku-social.webp',
    imageAlt: 'Simple Sudoku social card: the app on an iPhone beside the line "Sudoku, without ads." above a lake, hills, and pine trees at sunset.',
    href: '/products/simple-sudoku',
    appStoreUrl: 'https://apps.apple.com/us/app/simple-sudoku-quiet-nine/id6852170523',
  },
  {
    title: 'Wolf Creek Ski Guide',
    category: 'Ski-day guide',
    description: 'An independent iPhone and Apple Watch guide to Wolf Creek Ski Area: US 160 pass conditions, snow and grooming, 3D run previews, and My Day.',
    latest: 'Version 1.2.2 now live in the App Store — a mountain postcard of your day to share, Apple Watch recording without your iPhone nearby, and Apple Health workouts.',
    image: '/wolf-creek-ski-guide-social.webp',
    imageAlt: 'Wolf Creek Ski Guide social card: a skier in a red jacket turns through powder in the trees beneath the words Colorado / The San Juans, Wolf Creek.',
    href: '/products/wolf-creek-ski-guide',
    appStoreUrl: 'https://apps.apple.com/us/app/wolf-creek-ski-guide/id6849562461',
  },
  {
    title: 'Purgatory Ski Guide',
    category: 'Ski-day guide',
    description: 'An independent iPhone and Apple Watch guide to Purgatory Resort near Durango: US 550 conditions for your approach, snow and grooming, an offline terrain map, and a My day plan to share.',
    latest: 'Version 1.1.1 now live on the U.S. App Store — snow totals show when the resort reports 72-hour snowfall, and Today keeps yesterday’s report until the new one arrives.',
    image: '/purgatory-ski-guide-social.webp',
    imageAlt: 'Purgatory Ski Guide social card: a mid-century-style illustration of skiers and an orange chairlift below snow-covered peaks and a large sun.',
    href: '/products/purgatory-ski-guide',
    appStoreUrl: 'https://apps.apple.com/us/app/purgatory-ski-guide/id6850788979',
  },
  {
    title: 'Pocket Relay',
    category: 'Developer tools',
    description: 'An iPhone and iPad app for following your coding agent in Google Antigravity, approving its actions, and answering its questions away from your desk.',
    latest: 'Version 1.3.0 now live in the App Store — a rebuilt chat for steering the agent from the phone, with markdown tables, code blocks you can copy in one tap, queued follow-ups, and hands-free voice mode.',
    image: '/pocket-relay-social.png',
    imageAlt: 'Pocket Relay: the app mascot beside the line "Follow and steer your coding agent from your iPhone or iPad."',
    href: '/products/pocket-relay',
    appStoreUrl: 'https://apps.apple.com/us/app/pocket-relay-for-antigravity/id6837743748',
  },
  {
    title: 'Resolution Companion',
    category: 'Mobile app',
    description: 'An iOS app that turns a personal goal into short daily activities, with AI coaching and progress tracking.',
    latest: 'Version 1.7.2 now available in the App Store — Today and Journey reuse progress calculations, and it’s easier to tap the intended date or log a two-minute habit without hitting the control next to it.',
    image: '/resolution-companion-social.webp',
    imageAlt: 'Resolution Companion: a real app screen showing a reading habit and its two-minute alternative, with the app name and tagline.',
    href: '/products/resolution-companion',
    appStoreUrl: 'https://apps.apple.com/us/app/resolution-habit-tracker/id6757996708',
  },
  {
    title: 'Horse Racing Companion',
    category: 'Race-day analysis',
    description: 'An iOS app for independent Del Mar race-day analysis, with live odds, plain-language picks, and a record of results.',
    latest: 'Version 1.0.3 on the App Store — Bing Crosby meet 54 of 113 (47.8%), summer 45 of 103 (43.7%). Next meet: Del Mar summer 2027.',
    image: '/horse-racing-companion-social.jpg',
    imageAlt: 'Horse Racing Companion app screen showing a Del Mar race pick.',
    href: '/products/horse-racing-companion',
    appStoreUrl: 'https://apps.apple.com/us/app/horse-racing-companion/id6802113749',
  },
  {
    title: 'Steel City Gameday',
    category: 'Game-day app',
    description: 'Chat with Steelers fans in Steel City Public Crew or start a private Crew with friends. Make picks during the game and keep score all season.',
    latest: 'Version 1.0.13 now live in the App Store — Crew chat keeps your place when you scroll back and reply, ties display correctly in large Crews, and stale live scores show a refresh prompt.',
    image: '/steel-city-gameday.png',
    imageAlt: 'Steel City Gameday with a private Crew room and live Flash Pick',
    href: '/products/steel-city-gameday',
    appStoreUrl: 'https://apps.apple.com/us/app/steel-city-gameday/id6806732803',
  },
];

// Split an app's `latest` line ("Version 1.6.0 now available in the App Store —
// what changed") into a short version tag and the change note, so the card can
// show the version as metadata instead of a full release-note callout. Lines
// that don't match the pattern fall back to showing the whole text as the note.
function splitReleaseNote(latest: string): { version: string | null; note: string } {
  const version = latest.match(/Version\s+([\d.]+)/i)?.[1] ?? null;
  const dash = latest.indexOf('—');
  const note = dash >= 0 ? latest.slice(dash + 1).trim() : latest;
  return { version, note: note.charAt(0).toUpperCase() + note.slice(1) };
}

const recentMedia = [...mediaItems]
  .sort((a, b) => (a.date < b.date ? 1 : -1))
  .slice(0, 4);

// Newest digest edition for the homepage module. Both `days` and `archive`
// carry editions; sort a merged copy by date so the module is robust to
// whichever array the daily sync cron appended to. If a run ever fails, the
// module shows the last successful edition with its date visible — honest
// staleness, never a fabricated "today".
const latestDigestEdition = [...weeklyAiDigestData.days, ...(weeklyAiDigestData.archive ?? [])]
  .sort((a, b) => (a.isoDate < b.isoDate ? 1 : -1))[0];

// Parse the edition's raw markdown into per-article { headline, summary,
// higherEd } triples for the homepage module. The raw format (stable across
// editions): "• **headline** — summary ¶ 🔗 Graph: … ¶ 📌 Key takeaways: ¶ bullets".
// Summary = text between the em-dash and the 🔗 line (trimmed to one sentence);
// higherEd = the first takeaway bullet, which the digest pipeline writes
// through an institutional lens, so the higher-ed angle is authored content,
// not something this page invents.
function parseDigestArticles(raw: string): { headline: string; summary: string; higherEd: string }[] {
  return raw
    .split(/•\s+\*\*/)
    .slice(1)
    .map(block => {
      const headline = block.slice(0, block.indexOf('**')).trim();
      const afterHeadline = block.slice(block.indexOf('**') + 2);
      const graphIdx = afterHeadline.indexOf('🔗');
      const summaryText = afterHeadline
        .slice(0, graphIdx >= 0 ? graphIdx : undefined)
        .replace(/^\s*—\s*/, '')
        .trim();
      // one sentence: cut at the first ". " that follows at least 80 chars
      const sentenceEnd = summaryText.indexOf('. ', 80);
      const summary = (sentenceEnd >= 0 ? summaryText.slice(0, sentenceEnd + 1) : summaryText).trim();
      const takeawayIdx = afterHeadline.indexOf('Key takeaways:');
      const takeaways = takeawayIdx >= 0 ? afterHeadline.slice(takeawayIdx + 'Key takeaways:'.length) : '';
      const firstBullet = takeaways.split(/•\s+/).find(t => t.trim().length > 0);
      const higherEd = firstBullet ? firstBullet.replace(/\s+/g, ' ').trim() : '';
      return { headline, summary, higherEd };
    })
    .filter(a => a.headline.length > 0 && a.summary.length > 0);
}

const latestDigestArticles = parseDigestArticles(latestDigestEdition.raw).slice(0, 4);

// Newest UCSD AI Weekly edition for the homepage module — same honest-staleness
// pattern as the digest module: merged+sorted copy, shows the last successful
// edition with its date visible.
const latestNewsletterEdition = [...ucsdAiNewsletterData.editions, ...(ucsdAiNewsletterData.archive ?? [])]
  .sort((a, b) => (a.isoDate < b.isoDate ? 1 : -1))[0];

// Parse the newsletter's raw markdown bullets into { headline, summary, url }
// triples. Bullet format (stable): "- **[Headline](url)** — summary text."
function parseNewsletterItems(raw: string): { headline: string; summary: string; url: string }[] {
  const items: { headline: string; summary: string; url: string }[] = [];
  for (const line of raw.split('\n')) {
    const m = line.match(/^\s*-\s+\*\*\[([^\]]+)\]\(([^)]+)\)\*\*\s+—\s+(.*)$/);
    if (m) {
      const summaryText = m[3].trim();
      const sentenceEnd = summaryText.indexOf('. ', 80);
      items.push({
        headline: m[1].trim(),
        summary: (sentenceEnd >= 0 ? summaryText.slice(0, sentenceEnd + 1) : summaryText).trim(),
        url: m[2].trim(),
      });
    }
  }
  return items;
}

const latestNewsletterItems = parseNewsletterItems(latestNewsletterEdition.raw).slice(0, 3);

const headlineItalic = localFont({
  src: './fonts/newsreader-italic.woff2',
  weight: '400',
  style: 'italic',
  display: 'swap',
});

function formatNowDate(iso: string): string {
  const d = new Date(iso + 'T12:00:00Z');
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

const heroBlurDataURL = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAYCAIAAAB8wupbAAAACXBIWXMAAAsTAAALEwEAmpwYAAAEiklEQVQ4jR3P3U8aBwAA8PMDjs+DO+GO4/NAxK6CClVRQRTwkAMOuAOULwtqRSiKQjcVpVo/2jq0H+nWZZ3NmqUf2exLm21Ztuxl2VOTdcmW7GFblj3sfdne+rhkv//gBwwahCx78ea1463a9vtnvz757s1soRGd8u6sFtxOl806QPsD8Ug8GozGaGY6wgBuC2ozqUNUtHh5597TVy9fvckt1IqZ2K2tVZokHSNj2Vg8N5NmQtFEhE0xLNDXpWQob4QKJvKNxt2vvnn171yutFHKn9RXEoFANBBcms3OpzORYDQRiWVjcWAj5405kIiPJJ2juXjgxdmLfCqxUb60szIf9fniNF3KXbw4nQ5T4ViYybAx4NZKeDvdP2q1dOvwcszw9KA/x1rnkpnFmahzZMztmijns9lEMjRFs3Q0xcSAG4vW2yXzEm2JTTrK6d5He9ZiepKa9GdoX3B8ZNx+oZTLzEQTQV8wHmazbByop9F3i/Jne97bq+TmvOxWFV3Ouj2uybXw8OvjhWeVQJEhQwGGpuhklJ1lY0BjTrwxIzndJGvJgcNluFmVlrMuv4d8XPS/eb7/2/2VRnyUmqJDU4F4gJplGODOmu5KUroUQEJ2vJ43nTaMpYyTJv0PL5E/NRf/ebL1xc6cx0P5PV7G654JUsBeXv92UpF0S5aZ7qPL58+ajrU5VypMnyRHftzL/P3p7mFpdtxFUm4P63UngwFgO2tam0bWU3iBNqxO61fTwNaSq7qYP8hPvT4p/vmwVmL9tv6Bob7ecaslPDEGXFvo3Vk0VrPDgYnhiWF7xGU4qExvluZZv/dueuSPj7Yr2dSAbWh40O6w9vlG7UDaPzRDeTN0MBelarPMvVr669P99aX8hR7z1bnkg+tHvZ2Gc1pN//me0YFB2uMB1tNTlZiveXn6+WHph4+v/vWy+fkHDUyOW8zDzd0jj91uUMhNKmWfkeg1GpyDg8CXJ0u/nNV/f1n/+bOV7z/JfPshXWAdECTfrO7XChUt1mFQKggMtXUZTSq829AJPG6Q968M3a931lfaGmXpzSoRniDM52y7G0cXLFaVDDZpVDpMbjYQZr1Wr1YDjw5M7+1q71xVnR5riin9QrLHadMkI9nypSsoAusUqJnQKTuQcxqVmdDqlUpgvSZbrSDVClxYEJE+rmu8TYXy0kwmRNISPkjgWA+hhUVCAkPPazU6BQbM5zi72+I7R/BeQ1DfAOOMUCqEvGMkodbIIJFeqehS4UIeKJNAb2nValQGPLgHH18XbK2D5RJnaxOcdAt5HKjbaEHEIhyBO3GFXoHyQI5EKNArMAUiBZaL3NJie7XCfacK7jb4XUYuh4MQKgISgApYalCgOlQOcjliAV+LyVEpBNw+lDT3oaN90fF1UWEe5LS3wLCmS2uQQaIOSKzHMUwKtbW2ivh8vEOKiIUARbU7nG191lZLP6BUcttbeQK+UIOiGCzFOxAMliAikeD/g4gPCnkggGAtMrylA2uV4y2QBOS083hcjhqTQUKhSoboULlEKBAL+BCfx21v43M5/wEMT0GoKgOSAQAAAABJRU5ErkJggg==";

export default function Home() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Brett Pollak",
    "jobTitle": "Executive Director, IT Services",
    "description": "Executive Director at UC San Diego responsible for teams working across infrastructure, data, enterprise architecture, and AI platforms.",
    "url": "https://brettcpollak.com/",
    "image": "https://brettcpollak.com/brett-pollak-headshot-sit-center.png",
    "worksFor": {
      "@type": "EducationalOrganization",
      "name": "University of California San Diego",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "San Diego",
        "addressRegion": "CA",
        "addressCountry": "US"
      }
    },
    "alumniOf": {
      "@type": "EducationalOrganization",
      "name": "University of San Diego"
    },
    "knowsAbout": [
      "AI in Higher Education",
      "Institutional AI Deployment",
      "Vertical AI",
      "Agentic AI Workflows",
      "AI Governance",
      "Data Governance",
      "Citizen Developer Programs",
      "AI Infrastructure",
      "Digital Transformation",
      "TritonGPT",
      "TritonAI",
      "LiteLLM",
      "AI Agent Orchestration",
      "Higher Education Technology",
      "Technology Leadership",
      "AI Keynote Speaking",
      "AI Interviews and Publications"
    ],
    "hasOccupation": [
      {
        "@type": "Occupation",
        "name": "Higher Education Technology Executive",
        "occupationLocation": { "@type": "City", "name": "San Diego, CA" }
      },
      {
        "@type": "Occupation",
        "name": "Conference Speaker",
        "description": "Speaks about AI in higher education, agentic workflows, institutional AI governance, and campus AI implementation.",
        "occupationLocation": { "@type": "Country", "name": "United States" }
      }
    ],
    "sameAs": [
      "https://www.linkedin.com/in/brettpollak/",
      "https://github.com/bpollak",
      "https://members.educause.edu/brett-pollak",
      "https://asugsvsummit.com/speakers/brett-pollak",
      "https://www.slideshare.net/bpollak"
    ]
  };

  const tritonAISchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "TritonAI",
    "alternateName": "TritonAI Program at UC San Diego",
    "url": "https://brettcpollak.com/tritongpt",
    "description":
      "UC San Diego’s AI program includes the TritonAI Harness desktop pilot, the Gateway for model access and TritonGPT for campus chat.",
    "foundingDate": "2024",
    "parentOrganization": {
      "@type": "EducationalOrganization",
      "name": "University of California San Diego",
      "url": "https://ucsd.edu/"
    }
  };

  return (
    <main className={`${styles.home} min-h-screen bg-paper text-ink`} id="main-content" tabIndex={-1}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(tritonAISchema) }}
      />

      <section className={`${styles.intro} border-b border-line`}>
        <div className="mx-auto grid max-w-7xl items-center gap-7 px-6 py-6 sm:py-10 md:grid-cols-[1.25fr_0.75fr] md:gap-10 md:py-14 lg:gap-16 lg:py-16">
          <div>
            <p className={styles.role}>
              Executive Director, IT Services <span>UC San Diego</span>
            </p>
            <h1 className={styles.headline}>
              Technology leadership at <span className="whitespace-nowrap">UC San Diego</span>, and{' '}
              <span className={`${headlineItalic.className} text-signal-blue`}>the apps I build outside it.</span>
            </h1>
            <p className="mt-5 max-w-[37rem] text-[17px] leading-relaxed text-body sm:text-lg lg:text-xl lg:leading-[1.65]">
              By day I&rsquo;m the Executive Director of IT Services at UC San
              Diego, where my teams support infrastructure, data, campus services,
              and AI. Nights and weekends I design and ship my own products.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 sm:gap-x-6 lg:mt-8 lg:gap-x-8">
              <Link href="/products" className="button-primary group gap-3">
                See projects
                <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" className="transition-transform group-hover:translate-x-0.5 max-[370px]:hidden">
                  <path d="M2 10h16m-7-7 7 7-7 7" />
                </svg>
              </Link>
              <Link href="/ai-digest" className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-signal-blue underline-offset-4 hover:underline">
                <svg aria-hidden="true" className="max-[350px]:hidden" viewBox="0 0 22 20" width="20" height="19" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
                  <path d="M11 5Q7 2 1.5 3v13q5.5-1 9.5 2 4-3 9.5-2V3Q15 2 11 5Zm0 0v13" />
                </svg>
                Read the digest
              </Link>
            </div>
            <p className="mt-7 max-w-[37rem] border-t border-line pt-5 text-sm leading-6 text-body lg:mt-9">
              <Link href="/speaking" className="group">
                Recent talks <span className="block font-semibold text-ink group-hover:text-signal-blue sm:ml-1.5 sm:inline">EDUCAUSE · NACUBO · ASU+GSV · <span className="whitespace-nowrap">UC AI Council</span></span>
              </Link>
            </p>
          </div>
          <figure className="order-first md:order-none">
            <div className={styles.photo}>
              <Image src="/brettpollak-portrait-golden-hour.webp" alt="Brett Pollak on the UC San Diego campus" fill
                className="object-cover object-[center_30%]" placeholder="blur" blurDataURL={heroBlurDataURL}
                priority sizes="(min-width: 1280px) 438px, (min-width: 768px) 36vw, 100vw" />
            </div>
            <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 text-[13px] text-muted sm:text-sm">
              <Link href="/now" className="inline-block py-0.5 font-semibold text-signal-blue underline-offset-4 hover:underline">Current focus <span aria-hidden="true">→</span></Link>
              <time dateTime={currentNow.lastUpdated}>Updated {formatNowDate(currentNow.lastUpdated)}</time>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* FEATURED PODCAST — see featuredEpisode */}
      {showFeaturedEpisode && (
        <section className="border-b border-line bg-wash-blue" aria-labelledby="podcast-heading">
          <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:py-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-center lg:gap-16">
            <div>
              <p className="flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-signal-blue">
                <svg aria-hidden="true" width="36" height="26" viewBox="0 0 36 26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="shrink-0">
                  <path d="M2 11v4m4-8v12m4-16v20m4-14v8m4-12v16m4-19v22m4-16v10m4-12v14m4-9v4" />
                </svg>
                New podcast · {featuredEpisode.show}
              </p>
              <h2 id="podcast-heading" className="mt-3 text-2xl font-normal leading-tight md:text-[2rem]">
                {featuredEpisode.title}
              </h2>
              <p className="mt-2 font-mono text-xs text-muted">
                <time dateTime={featuredEpisode.date}>{featuredEpisode.displayDate}</time> · {featuredEpisode.minutes} min
              </p>
              <p className="mt-4 max-w-2xl text-base leading-7 text-body">{featuredEpisode.summary}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a href={featuredEpisode.listenUrl} target="_blank" rel="noopener noreferrer" className="button-primary">
                  Listen on Apple Podcasts ↗<span className="sr-only"> (opens in a new tab)</span>
                </a>
                <a href={featuredEpisode.episodeUrl} target="_blank" rel="noopener noreferrer" className="button-secondary bg-paper-strong">
                  Episode page ↗<span className="sr-only"> on Campus Technology (opens in a new tab)</span>
                </a>
              </div>
            </div>
            <div>
              <p className="border-b border-ink pb-2 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-ink">In this episode</p>
              <ol className="divide-y divide-line">
                {featuredEpisode.chapters.map(chapter => (
                  <li key={chapter.time} className="grid grid-cols-[3.5rem_1fr] py-2.5 text-[15px]">
                    <span className="font-mono text-xs leading-6 text-muted">{chapter.time}</span>
                    <span className="text-ink">{chapter.title}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      )}

      {/* TRITONAI & CAMPUS WORK */}
      <section id="selected-work" className="border-b border-line bg-paper-strong" aria-labelledby="tritonai-heading">
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-[4.5rem]">
          <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-2">
            <h2 id="tritonai-heading" className="text-3xl font-normal md:text-[2.5rem]">TritonAI at UC San Diego</h2>
            <a href="https://tritonai.ucsd.edu" target="_blank" rel="noopener noreferrer"
              className="inline-block py-0.5 text-[15px] font-semibold text-signal-blue underline-offset-4 hover:underline">
              tritonai.ucsd.edu ↗
            </a>
          </div>
          <p className="mt-3 max-w-2xl text-base leading-7 text-body">
            I work with colleagues across campus to build and support TritonAI. The Harness brings AI into the files people work with every day. The Gateway gives us a common way to connect those tools to approved models.
          </p>

          <ol className="mt-8 grid border-t-2 border-ink md:grid-cols-3">
            {featuredWork.map((study, index) => {
              const external = study.href.startsWith('http');
              return (
                <li key={study.id}
                  className="flex flex-col border-b border-line py-7 md:border-b-0 md:px-7 md:first:pl-0 md:last:pr-0 md:[&:not(:last-child)]:border-r">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-signal-blue">
                    {String(index + 1).padStart(2, '0')} · {study.stepLabel}
                    <span className="ml-2 font-normal normal-case tracking-normal text-muted">{study.status}</span>
                  </p>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-[1.75rem] font-medium leading-tight">{study.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-body">{study.summary}</p>
                  {external ? (
                    <a href={study.href} target="_blank" rel="noopener noreferrer"
                      className="mt-auto inline-flex pt-5 text-sm font-semibold text-signal-blue underline underline-offset-4">
                      {study.linkLabel} ↗<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <Link href={study.href} className="mt-auto inline-flex pt-5 text-sm font-semibold text-signal-blue underline underline-offset-4">
                      {study.linkLabel} →
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>

          {/* Featured experiment: TritonAI Harness Chat (components/HarnessChatSpotlight) */}
          <div className="mt-12">
            <HarnessChatSpotlight headingLevel="h3" compactOnMobile />
          </div>

          {/* Campus dispatches, from lib/homeUpdatesData */}
          <div className="mt-12">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-ink pb-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-ink">Recent campus dispatches</h3>
              <Link href="/now" className="inline-block py-0.5 text-sm font-semibold text-signal-blue underline underline-offset-4">Full current focus →</Link>
            </div>
            <ul className="divide-y divide-line border-b border-line">
              {updatesByArea('work').slice(0, 3).map(update => (
                <li key={update.text}>
                  <a href={update.href} target="_blank" rel="noopener noreferrer"
                    className="group grid gap-1 py-4 sm:grid-cols-[auto_7.5rem_1fr_auto] sm:items-center sm:gap-4">
                    <span aria-hidden="true" className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-line bg-white sm:flex">
                      {iconForUrl(update.href) ? (
                        <Image src={iconForUrl(update.href) as string} alt="" width={20} height={20} className="h-5 w-5" unoptimized />
                      ) : (
                        <span className="font-mono text-xs font-bold text-body">UC</span>
                      )}
                    </span>
                    <span className="font-mono text-xs text-muted">{update.date}</span>
                    <span className="min-w-0">
                      <span className="block text-base font-medium leading-6 text-ink group-hover:text-signal-blue">{update.text}</span>
                      {update.note && <span className="mt-0.5 block text-sm leading-6 text-body">{update.note}</span>}
                    </span>
                    <span aria-hidden="true" className="hidden font-mono text-xs text-signal-blue sm:inline">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* APPS */}
      <section className="border-b border-line bg-paper" aria-labelledby="featured-apps-heading">
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-[4.5rem]">
          <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-2">
            <h2 id="featured-apps-heading" className="text-3xl font-normal md:text-[2.5rem]">Apps I&apos;ve built</h2>
            <Link href="/products" className="inline-block py-0.5 text-[15px] font-semibold text-signal-blue underline-offset-4 hover:underline">All projects →</Link>
          </div>
          <p className="mt-3 max-w-2xl text-base leading-7 text-body">
            Nights and weekends I build independent mobile apps, campus prototypes, and automated personal agent systems.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featuredApps.map(app => {
              const release = splitReleaseNote(app.latest);
              return (
                <article key={app.title} className={`${styles.appCard} flex flex-col overflow-hidden rounded-lg border border-line bg-paper-strong`}>
                  <div className="relative aspect-[1200/630] border-b border-line bg-white">
                    <Image src={app.image} alt={app.imageAlt} fill
                      className="object-cover" sizes="(min-width: 1280px) 290px, (min-width: 768px) 50vw, 100vw" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[13px] font-semibold text-signal-blue">
                      {app.category}
                      {release.version && <> · <span className="font-mono text-xs">v{release.version}</span></>}
                    </p>
                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-[1.625rem] font-medium leading-tight">{app.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-body">{app.description}</p>
                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted">
                      <span className="font-semibold text-body">New:</span> {release.note}
                    </p>
                    <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-6">
                      <a href={app.appStoreUrl} target="_blank" rel="noopener noreferrer" className="button-primary">
                        Get it on the App Store<span className="sr-only">: {app.title} (opens in a new tab)</span>
                      </a>
                      <Link href={app.href} className="inline-block py-0.5 text-sm font-semibold text-signal-blue underline underline-offset-4">
                        Case study<span className="sr-only">: {app.title}</span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* WRITING — the two newsletters, side by side, headlines only */}
      <section className="border-b border-line bg-paper-strong" aria-labelledby="writing-heading">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 md:py-[4.5rem] lg:grid-cols-[0.8fr_2fr] lg:gap-16">
          <div>
            <h2 id="writing-heading" className="text-3xl font-normal md:text-[2.5rem]">What I publish</h2>
            <p className="mt-4 text-base leading-7 text-body">
              Two newsletters: a daily AI briefing for people who run technology in higher education,
              and a Monday update on UC San Diego&rsquo;s own AI tools and programs.
            </p>
            <p className="mt-4 text-sm leading-6 text-body">
              Both are produced with an agent I built and run on-premises.{' '}
              <Link href="/ai-agent-architecture" className="inline-block py-0.5 font-semibold text-signal-blue underline underline-offset-4">How it works →</Link>
            </p>
          </div>

          <div className="grid gap-12 md:grid-cols-2 md:gap-10">
            <div className="flex flex-col">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b-2 border-ink pb-2.5">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-ink">
                  <Link href="/ai-digest" className="inline-block py-1.5 hover:text-signal-blue">The AI Digest</Link>
                </h3>
                <span className="text-xs text-muted">Daily · <span className="font-mono">{latestDigestEdition.isoDate}</span></span>
              </div>
              <ul className="divide-y divide-line border-b border-line">
                {latestDigestArticles.slice(0, 3).map(article => (
                  <li key={article.headline}>
                    <Link href={`/ai-digest/${latestDigestEdition.isoDate}`} className="group block py-3.5">
                      <span className="block text-base font-medium leading-6 text-ink group-hover:text-signal-blue">{article.headline}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                <Link href={`/ai-digest/${latestDigestEdition.isoDate}`} className="inline-block py-0.5 text-signal-blue underline underline-offset-4">
                  Read the full edition<span className="sr-only"> of the AI Digest</span> →
                </Link>
                <Link href="/ai-digest" className="inline-block py-0.5 text-signal-blue underline underline-offset-4">
                  Past editions<span className="sr-only"> of the AI Digest</span>
                </Link>
              </div>
              <div className="mt-8">
                <SubscribeForm headingLevel="h4" compact />
              </div>
            </div>

            <div className="flex flex-col">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b-2 border-ink pb-2.5">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-ink">
                  <Link href="/ucsd-ai-news" className="inline-block py-1.5 hover:text-signal-blue">UCSD AI Weekly</Link>
                </h3>
                <span className="text-xs text-muted">Mondays · <span className="font-mono">{latestNewsletterEdition.isoDate}</span></span>
              </div>
              <ul className="divide-y divide-line border-b border-line">
                {latestNewsletterItems.map(item => (
                  <li key={item.headline}>
                    <Link href={`/ucsd-ai-news/${latestNewsletterEdition.isoDate}`} className="group block py-3.5">
                      <span className="block text-base font-medium leading-6 text-ink group-hover:text-signal-blue">{item.headline}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                <Link href={`/ucsd-ai-news/${latestNewsletterEdition.isoDate}`} className="inline-block py-0.5 text-signal-blue underline underline-offset-4">
                  Read the full edition<span className="sr-only"> of UC San Diego AI Weekly</span> →
                </Link>
                <Link href="/ucsd-ai-news" className="inline-block py-0.5 text-signal-blue underline underline-offset-4">
                  Past editions<span className="sr-only"> of UC San Diego AI Weekly</span>
                </Link>
              </div>
              <p className="mt-8 text-sm leading-6 text-body">
                Also published on{' '}
                <a href="https://tritonai.ucsd.edu" target="_blank" rel="noopener noreferrer" className="inline-block py-0.5 font-semibold text-signal-blue underline underline-offset-4">tritonai.ucsd.edu ↗</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SPEAKING & PRESS */}
      <section className="bg-ink text-white" aria-labelledby="speaking-heading">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:py-20 lg:grid-cols-[0.95fr_1.05fr] xl:gap-16">
          <div>
            <h2 id="speaking-heading" className="text-3xl font-normal leading-tight sm:text-4xl md:text-[2.75rem]">
              Talks on AI in higher education
            </h2>
            <p className="mt-5 text-base leading-7 text-on-dark">
              I speak to institutional leaders, IT conferences, and campus communities on
              moving AI from experimental pilots to production infrastructure, governed agent workflows,
              and shared multi-campus platforms.
            </p>
            <ol className="mt-7 border-t border-white/15">
              {[
                { title: 'Institutional AI: From Pilot to Service', note: 'Architecture, governance, and on-premises hosting at university scale' },
                { title: 'Agentic AI Workflows in Higher Ed', note: 'Supervised agents, operational ROI, and human review gates' },
                { title: 'Governed Agent Workspaces and Shared Infrastructure', note: 'Gateway keys, developer enablement, and multi-campus AI economics' },
              ].map((talk, index) => (
                <li key={talk.title} className="grid grid-cols-[2.25rem_1fr] border-b border-white/15 py-3.5">
                  <span className="font-mono text-xs text-on-dark-muted">{String(index + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="block text-sm font-semibold text-white">{talk.title}</span>
                    <span className="block text-sm leading-6 text-on-dark-muted">{talk.note}</span>
                  </span>
                </li>
              ))}
            </ol>
            <Link href="/speaking" className="mt-8 inline-flex min-h-11 items-center justify-center rounded-sm bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-wash-blue">
              Speaking topics &amp; booking →
            </Link>
          </div>

          <div>
            <div className="mb-4 flex items-center justify-between">
              <p className="rule-label text-on-dark-muted">Writing &amp; Press</p>
              <Link href="/media" className="inline-block py-0.5 text-sm font-semibold text-white underline underline-offset-4">All {mediaItems.length} appearances →</Link>
            </div>
            <div className="divide-y divide-white/12 border-y border-white/12">
              {recentMedia.map((item) => {
                const icon = iconForUrl(item.url);
                return (
                  <a
                    key={item.url}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid gap-2 py-4 transition-colors hover:bg-white/[0.04] sm:grid-cols-[auto_7.5rem_1fr_auto] sm:items-center sm:gap-4 sm:px-2"
                  >
                    <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-white/15 bg-white/[0.06]">
                      {icon ? (
                        <Image src={icon} alt="" width={20} height={20} className="h-5 w-5" unoptimized />
                      ) : (
                        <span className="font-mono text-xs font-bold text-white/60">{publicationInitials(item.publication)}</span>
                      )}
                    </span>
                    <span className="font-mono text-xs text-on-dark-muted">{item.date}</span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-white">{item.publication}</span>
                      <span className="mt-0.5 block text-sm leading-6 text-on-dark">{item.title}</span>
                    </span>
                    <span className="font-mono text-xs text-on-dark-muted">{item.category}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
