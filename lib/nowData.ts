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
  lastUpdated: "2026-12-06",
  location: "San Diego, California",
  intro:
    "A short record of where my attention is going, at UC San Diego and on the apps I build. Updated when something material changes.",
  items: [
    {
      label: "Institutional AI at UC San Diego",
      body:
        "TritonGPT runs across campus on university-hosted infrastructure. Routine traffic stays on hardware we control. The November town hall drew about 600 people, and the clearest feedback was that the hard part is the first click, not the demo. December's follow-up is one tool at a time, step by step. The proposal on the table is a five-session series through spring, alongside a campus AI council that is still taking shape. Late November brought the first statewide press. CalMatters called TritonGPT the most advanced university-controlled AI platform in California.",
    },
    {
      label: "Developer enablement and operational agents",
      body:
        "The TritonAI Harness is the supported build path for campus developers. Training sits behind it and releases ship steadily on the 0.4 line. On-premises inference carries no recharge for administrative work. Cloud routes bill to a departmental chartstring. Access stopped being the constraint this year, and fluency is the constraint now. The team publishes an anonymous usage snapshot, so adoption claims are checkable instead of asserted. Agents are moving into real workflows: offer drafting against peer benchmarks, self-service access requests, leadership questions over institutional data.",
    },
    {
      label: "Shared infrastructure across campuses",
      body:
        "Partner institutions run their own branded assistants on the shared TritonAI platform. Institutions outside the UC system keep asking about the same model. GPU capacity for data science, machine learning, and teaching is funded and being built out under Parasol. On core infrastructure the direction is up, not down. More on-premises capacity, cloud workloads coming back, and the data platform and identity registry both being modernized.",
    },
    {
      label: "Systemwide and national AI governance",
      body:
        "I serve on the inaugural NASH AI Advisory Board, on its Data Infrastructure and Privacy working group. It is the first national AI effort built exclusively for public higher education systems. A systemwide commercial assistant agreement landed in November, which makes the case for institutional control sharper, not weaker. The position doesn't move: one gateway in front of every model, access governed by data classification, and usage metering from day one.",
    },
    {
      label: "The apps I build",
      body:
        "Resolution Companion 1.7 is live. Its coach now names two or three steps toward a goal so you can pick a first one. Harness Chat 1.4 is on the App Store: a notification can show a short title only that phone can read, never the answer. A voice-immersion language app is in TestFlight. A fantasy football app of mine is back there too, after its builds expired.",
    },
  ],
};

/**
 * Optional archive of past /now snapshots. Empty for now;
 * the weekly cron may append entries here when it makes a substantive
 * change so visitors can see how the focus has shifted over time.
 */
export const nowArchive: NowSnapshot[] = [];
