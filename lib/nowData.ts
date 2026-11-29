/**
 * /now page data — what Brett is focused on right now.
 *
 * Auto-refreshed weekly by the Hermes `now-page-weekly-refresh` cron job
 * (Sundays ~11:33am PT). The cron only updates this file when it detects
 * meaningful drift; otherwise the file is unchanged.
 *
 * Manual edits welcome — the cron compares against current state and only
 * pushes changes that the prompt has reasoned about, so a human edit will
 * stick until something materially changes.
 */

export type NowItem = {
  /** Section heading, e.g., "Work focus" */
  label: string;
  /** 1–3 sentences. Plain prose, written like you'd tell a friend. */
  body: string;
};

export type NowSnapshot = {
  /** ISO date string, e.g., "2026-04-24". Always present. */
  lastUpdated: string;
  /** Where Brett is right now, e.g., "San Diego, California". Optional. */
  location?: string;
  /** Optional one-line opener under the page title. */
  intro?: string;
  /** The actual /now content, in display order. */
  items: NowItem[];
};

export const currentNow: NowSnapshot = {
  lastUpdated: "2026-11-29",
  location: "San Diego, California",
  intro:
    "A short record of where my attention is going, at UC San Diego and on the apps I build. Updated when something material changes.",
  items: [
    {
      label: "Institutional AI at UC San Diego",
      body:
        "TritonGPT runs across campus and defaults to university-hosted infrastructure, so routine traffic stays on hardware we control. Voice Mode, an in-chat coding sandbox, and a Canvas LMS integration are live. The November town hall drew about 600 people and the sharpest feedback was simple: show the first click, not a finished demo. December's session is step by step, one tool at a time, and the proposed follow-on is a five-session series through spring alongside a campus AI council that is still forming. Late November brought the first statewide press: CalMatters called TritonGPT the most advanced university-controlled AI platform in California, and the community college system now cites UC San Diego as a partner in its own AI network proposal.",
    },
    {
      label: "Developer enablement and operational agents",
      body:
        "The TritonAI Harness is the supported build path for campus developers, with a rebuilt training course and regular releases on the 0.4 line. On-premises inference carries no recharge for campus administrative work, while cloud routes bill to a departmental chartstring. Access stopped being the constraint this year. Fluency is the constraint now. The team publishes an anonymous usage snapshot, so adoption claims are checkable instead of asserted. Supervised agents are moving into core workflows: offer drafting with peer benchmarks, self-service access requests, and leadership Q&A over institutional data.",
    },
    {
      label: "Shared infrastructure across campuses",
      body:
        "The shared TritonAI platform now carries a handful of partner institutions, each running its own branded assistant on the same infrastructure, and institutions outside the UC system are asking about the same model. I've been taking the Harness to the systemwide AI community of practice as a UC-agnostic build platform. GPU capacity for data science, machine learning, and teaching is funded and being built out under Parasol, the platform's new name. On core infrastructure, on-premises capacity is going up, not down, while we modernize the campus data platform and identity registry.",
    },
    {
      label: "Systemwide and national AI governance",
      body:
        "I serve on the inaugural NASH AI Advisory Board, the first national AI effort built exclusively for public higher education systems, on its Data Infrastructure and Privacy working group. Across systemwide and national conversations my focus is the same: one gateway in front of every model, access governed by data classification, and usage metering from day one.",
    },
    {
      label: "The apps I build",
      body:
        "Resolution Companion 1.6.1 is live with per-habit reminders, and the next version has cleared review and is waiting on the store to serve it. Steel City Gameday shipped a navigation rebuild, a sticker pack, and a picks-first site refresh this week. Harness Chat, the phone client I built for the Harness, is on the App Store: a notification can show a short title only the phone can read, never the answer. I also started a voice-immersion language app; it's in TestFlight.",
    },
  ],
};

/**
 * Optional archive of past /now snapshots. Empty for now;
 * the weekly cron may append entries here when it makes a substantive
 * change so visitors can see how the focus has shifted over time.
 */
export const nowArchive: NowSnapshot[] = [];
