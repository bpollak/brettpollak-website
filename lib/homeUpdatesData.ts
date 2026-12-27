import { tritonAiMetrics } from './tritonAiMetrics';

/**
 * Homepage "Working on now" — three horizontal modules: UC San Diego work,
 * personal builds, and media & speaking. Rows use the site's index-row
 * language (mono date, plain text, hover accent) — no sentence underlines.
 *
 * Maintained by the Hermes `website-content-weekly-audit` job (Sunday 12:33).
 * The old `home-page-weekly-refresh` job this file used to name no longer
 * exists, so nothing refreshes these rows automatically between audits.
 * Manual edits welcome; an audit run only adds a row when a shipped release
 * or launch clearly supersedes the newest one here.
 *
 * Rules:
 * - Keep 3–4 rows per module. Keep one module per area of life.
 * - `date` is when the thing happened or shipped (ISO). Display sorts newest first.
 * - `text` is a short plain-language title. No sentence underline in UI.
 * - `note` (optional) one-line context shown under the title.
 * - `href` points at the live artifact (app site, release notes, article, event).
 */

export type HomeUpdateArea = 'work' | 'personal' | 'media';

export type HomeUpdate = {
  date: string;
  area: HomeUpdateArea;
  text: string;
  note?: string;
  href: string;
};

export type HomeUpdatesData = {
  lastUpdated: string;
  updates: HomeUpdate[];
};

export const homeUpdates: HomeUpdatesData = {
  lastUpdated: '2026-12-26',
  updates: [
    // ── UC San Diego work ─────────────────────────────────────────────
    {
      date: '2026-12-12',
      area: 'work',
      text: 'TritonAI Dictation pilot: hold one key and speak in any app',
      note: 'Mac and Windows speech-to-text installed through the TritonAI Harness, on UC-hosted speech models, with no transcript history.',
      href: 'https://tritonai.ucsd.edu/dictation/',
    },
    {
      date: '2026-12-20',
      area: 'work',
      text: 'Harness 0.4.4 is the current stable release',
      note: 'Save an API key under Secrets and ask for it by name — Harness always asks before using it to make changes. Also Outlook meeting times, Teams chat and Lucid in place, Auto-accept edits on by default for new chats, and a Linux AppImage or Debian package.',
      href: 'https://tritonai.ucsd.edu/developer-apis/harness-release-notes.html',
    },
    {
      date: '2026-12-02',
      area: 'work',
      text: `TritonAI Gateway processed ${tritonAiMetrics.gateway.tokensBillions}B tokens and logged ${tritonAiMetrics.gateway.requestsMillions}M requests`,
      note: `${tritonAiMetrics.gateway.period}. Self-hosted and internal routes accounted for ${tritonAiMetrics.gateway.selfHostedAndInternalPercent}% of tokens.`,
      href: tritonAiMetrics.gateway.source,
    },

    // ── Personal work ─────────────────────────────────────────────────
    {
      date: '2026-12-24',
      area: 'personal',
      text: 'Purgatory Ski Guide is live on the App Store',
      note: 'Free for iPhone and Apple Watch: US 550 conditions for the Durango or Silverton approach, an offline terrain map, and a My day plan to share. Version 1.1 adds push alerts and an hourly forecast.',
      href: 'https://purgatoryskiguide.com/app/',
    },
    {
      date: '2026-12-26',
      area: 'personal',
      text: 'Simple Sudoku 1.0.0 is live on the App Store',
      note: 'Free and ad-free: 10,000 offline puzzles, hints that explain the logic, saved games, and three themes. AI Coach is in private 1.1 beta.',
      href: 'https://simplesudokuapp.com/',
    },
    {
      date: '2026-12-21',
      area: 'personal',
      text: 'Wolf Creek Ski Guide is live on the App Store',
      note: 'Free for iPhone and Apple Watch: US 160 pass conditions, snow and grooming, 3D run previews, and My Day. Version 1.1.3 adds push alerts, widgets, and an hourly forecast.',
      href: 'https://wolfcreekskiguide.com/app',
    },
    {
      date: '2026-12-21',
      area: 'personal',
      text: 'Resolution Companion 1.7.1: quicker daily check-ins',
      note: 'Check-ins and note edits now save only what changed, Coach has more room for the conversation, and the Journey calendar keeps the month and arrows in view.',
      href: 'https://resolutioncompanion.com/',
    },

    // ── Media & speaking ──────────────────────────────────────────────
    {
      date: '2026-08-10',
      area: 'media',
      text: 'EDUCAUSE Member QuickTalk',
      note: 'The Next Data Decision — what institutions should focus on in their data journey.',
      href: 'https://events.educause.edu/member-quicktalks/2026/the-next-data-decision-what-institutions-should-focus-on-in-their-data-journey',
    },
    {
      date: '2026-08-03',
      area: 'media',
      text: 'Higher Ed AI Playbook',
      note: "Inside UC San Diego's build-it-yourself AI strategy — 2.5 hours to 11 minutes on transcripts.",
      href: 'https://www.higheredaiplaybook.com/p/25-hours-to-11-minutes-60000-transcripts',
    },
    {
      date: '2026-06-03',
      area: 'media',
      text: 'UC AI Council webinar: AI literacy framework',
      note: 'Mitigating Risk through Awareness — a framework for AI literacy.',
      href: 'https://ucop.zoom.us/webinar/register/WN_DxGMOcL1RdG-bcyOmfOC1Q',
    },
  ],
};

export const updatesByArea = (area: HomeUpdateArea): HomeUpdate[] =>
  homeUpdates.updates
    .filter(update => update.area === area)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
