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
  lastUpdated: '2026-12-16',
  updates: [
    // ── UC San Diego work ─────────────────────────────────────────────
    {
      date: '2026-12-16',
      area: 'work',
      text: 'TritonAI Dictation pilot: hold one key and speak in any app',
      note: 'Mac and Windows speech-to-text installed through the TritonAI Harness, on UC-hosted speech models, with no transcript history.',
      href: 'https://tritonai.ucsd.edu/dictation/',
    },
    {
      date: '2026-12-10',
      area: 'work',
      text: 'Harness 0.4.3 is the current stable release',
      note: 'Default (Work / Tasks) or Heavy (Build / Code) model choice, Microsoft 365 sign-in through the browser, and dictation from the message box.',
      href: 'https://tritonai.ucsd.edu/developer-apis/harness-release-notes.html',
    },
    {
      date: '2026-11-08',
      area: 'work',
      text: 'TritonAI Gateway crosses 598B tokens and 166M requests',
      note: 'January–October 2026 campus usage, with 89.6% served on self-hosted university infrastructure.',
      href: 'https://tritonai.ucsd.edu/developer-apis/index.html',
    },
    {
      date: '2026-10-26',
      area: 'work',
      text: 'Harness 0.4.1: record a task, turn it into a reusable skill',
      note: 'Demonstrate a task in your desktop apps and the agent works with you to turn the recorded steps into a skill you can reuse.',
      href: 'https://tritonai.ucsd.edu/developer-apis/harness-release-notes.html',
    },

    // ── Personal work ─────────────────────────────────────────────────
    {
      date: '2026-11-24',
      area: 'personal',
      text: 'Pocket Relay 1.0 live on the App Store',
      note: 'A free iPhone and iPad app for following your coding agent in Google Antigravity and approving its actions from anywhere.',
      href: 'https://pocketrelay.app/',
    },
    {
      date: '2026-11-28',
      area: 'personal',
      text: 'Resolution Companion 1.7.0: Coach names your next steps',
      note: 'Coach now names two or three steps toward your resolution, with a cleaner plan review and improved reliability.',
      href: 'https://resolutioncompanion.com/',
    },
    {
      date: '2026-11-30',
      area: 'personal',
      text: 'Horse Racing Companion: 2026 season complete, 54 of 113 (47.8%) at Bing Crosby',
      note: 'Summer: 45 of 103 (43.7%). Dead-heat grading, Pool money card, and Season Pass screen. Next meet: summer 2027.',
      href: 'https://horseracingcompanion.com/',
    },
    {
      date: '2026-12-13',
      area: 'personal',
      text: 'Steel City Gameday 1.0.13: Crew chat keeps your place',
      note: 'Scroll back through a busy thread and reply without losing your spot, with correct tie displays and a Lock Screen refresh prompt.',
      href: 'https://steelcitygameday.com/updates/#v1-0-13',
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
