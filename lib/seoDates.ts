import { projectWalkthroughs } from "./projectWalkthroughs";
import { mediaItems } from "./mediaData";
import { weeklyAiDigestData } from "./weeklyAiDigestData";
import { ucsdAiNewsletterData } from "./ucsdAiNewsletterData";
import { currentNow } from "./nowData";

export const SITE_URL = "https://brettcpollak.com";

/**
 * Hand-maintained "content last meaningfully changed" dates (ISO YYYY-MM-DD)
 * for pages whose copy lives in the page file itself rather than in a lib/
 * data module. These feed the sitemap <lastmod> values and per-page JSON-LD
 * dateModified, so a stale entry teaches crawlers to distrust the sitemap.
 *
 * Bump the matching entry whenever a page's content changes substantively
 * (copy, sections, data points) — not for pure styling/refactor commits.
 *
 * "The page file" includes a sibling *Content.tsx component where one exists:
 * /tritongpt, /podcasts, /contact, and /linkedin keep most of their copy
 * there, not in page.tsx. Editing TritonGPTContent.tsx is a /tritongpt content
 * change and needs the same bump — that gap is how /tritongpt's entry drifted
 * seven weeks behind its own copy.
 *
 * Do NOT add data-driven routes here (/media, /ai-digest, /ucsd-ai-news,
 * /now): their dates are derived from the data modules below and update
 * automatically when the Hermes content crons refresh the data files.
 */
export const staticPageDates: Record<string, string> = {
  ...Object.fromEntries(projectWalkthroughs.map(project => [`/products/${project.slug}`, "2026-09-07"])),
  "/": "2026-12-30",  // Apps: Powder Rush Freeride card and version refreshes
  "/work": "2026-12-17",  // November Gateway usage report
  "/about": "2026-12-30",  // App count refreshed (eight in the App Store, names Powder Rush Freeride)
  "/tritongpt": "2026-12-17",  // Harness and Gateway, workshop exercise and usage figures
  "/speaking": "2026-11-20",  // refreshed bio, 2026 topics, May 2026 UC AI Council featured session
  "/products": "2026-12-30",  // Added Powder Rush Freeride and Moonhop walkthroughs
  "/products/resolution-companion": "2026-12-28",  // version 1.7.2 live on the App Store
  "/products/tritonai-harness-chat": "2026-12-16",  // v1.6: search, project filtering, file previews; promoted to campus-tools
  "/products/pocket-relay": "2026-12-13",  // Pocket Relay 1.3.0: rebuilt chat, voice mode, encrypted relay
  "/products/passports-visitor-management": "2026-11-20",  // clarified prototype vs campus production
  "/products/cason-recruiting-crm": "2026-07-14",
  "/products/cason-scholarship-agent": "2026-07-25",
  "/ai-agent-architecture": "2026-12-27",  // weekly refresh: graph 1,449 nodes, wiki 1,845 pages
  "/podcasts": "2026-06-01",
  "/linkedin": "2026-10-26",  // title
  "/tritonai-meeting-scheduler": "2026-10-04",
  "/sent-using-tritonai": "2026-10-02",
  "/contact": "2026-12-20",  // Fuller search description
  "/products/horse-racing-companion": "2026-12-16",  // 2026 season complete: 54 of 113 (47.8%) Bing Crosby, 45 of 103 (43.7%) summer
  "/products/steel-city-gameday": "2026-12-17",  // Clarify how to join public and private Crews
  "/products/tritonai-dictation": "2026-12-16",  // new walkthrough: desktop pilot for Mac and Windows
  "/products/uc-san-diego-next": "2026-12-16",  // new walkthrough: student-experience prototype
  "/products/wolf-creek-ski-guide": "2026-12-28",  // v1.2.2 live: postcard, Watch without iPhone, Apple Health
  "/products/process-discovery": "2026-10-04",  // last entry edit (git history)
  "/products/tritonai-meeting-scheduler": "2026-10-04",  // entry added
  "/products/reviewdraft": "2026-12-16",  // last entry edit (git history)
  "/products/immerse": "2026-12-20",  // new walkthrough: internal TestFlight
  "/products/simple-sudoku": "2026-12-29",  // v1.2 live: iPad support and Coach
  "/products/purgatory-ski-guide": "2026-12-28",  // v1.1.1 live: snow-total fix
  "/products/powder-rush-freeride": "2026-12-30",  // new walkthrough: v1.0 live on the U.S. App Store
  "/products/moonhop": "2026-12-30",  // new walkthrough: internal TestFlight build 8
};

/** First-published dates for long-form pages that carry Article JSON-LD. */
export const pagePublishDates: Record<string, string> = {
  "/ai-agent-architecture": "2026-05-31",
};

function maxIso(dates: string[]): string {
  return dates.reduce((a, b) => (a > b ? a : b));
}

function minIso(dates: string[]): string {
  return dates.reduce((a, b) => (a < b ? a : b));
}

// Build date in Pacific time, the site's editorial timezone: a UTC date would
// stamp an evening build with tomorrow's date.
const buildDateIso = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Los_Angeles',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
}).format(new Date());

/**
 * Media items can carry future dates (scheduled talks and events). A future
 * <lastmod> makes crawlers distrust the whole sitemap, so future-dated items
 * are left out of the derivation and anything still ahead of the build date is
 * clamped to it.
 */
function clampToBuildDate(iso: string): string {
  return iso > buildDateIso ? buildDateIso : iso;
}

// Derived automatically from the data modules; nothing to maintain here.
// Future-dated items are excluded, so one scheduled talk cannot pin <lastmod>
// to the build date on every deploy.
export const latestMediaDate = clampToBuildDate(
  maxIso([
    '2026-11-20', // Featured selections revised November 20.
    ...mediaItems.map((item) => item.date).filter((date) => date <= buildDateIso),
  ]),
);

export const latestDigestDate = clampToBuildDate(
  maxIso([
    weeklyAiDigestData.weekOf,
    ...weeklyAiDigestData.days.map((day) => day.isoDate),
  ]),
);

export const latestNewsletterDate = clampToBuildDate(
  maxIso([
    ucsdAiNewsletterData.weekOf,
    ...ucsdAiNewsletterData.editions.map((edition) => edition.isoDate),
  ]),
);

export const earliestNewsletterDate = minIso([
  ucsdAiNewsletterData.weekOf,
  ...ucsdAiNewsletterData.editions.map((edition) => edition.isoDate),
]);

export const nowLastUpdated = currentNow.lastUpdated;

/** Most recent change anywhere on the site (used by /llms-full.txt). */
export const siteLastUpdated = maxIso([
  ...Object.values(staticPageDates),
  latestMediaDate,
  latestDigestDate,
  latestNewsletterDate,
  nowLastUpdated,
]);

/** Noon UTC avoids the date shifting across timezones in <lastmod>. */
export function isoToDate(iso: string): Date {
  return new Date(`${iso}T12:00:00Z`);
}
