/**
 * /now page data: what Brett is focused on right now.
 *
 * Auto-refreshed weekly by the Hermes `now-page-weekly-refresh` cron job
 * (Sundays ~11:33am PT). The cron only updates this file when it detects
 * meaningful drift; otherwise the file is unchanged.
 *
 * Manual edits welcome. The cron compares against current state and only
 * pushes changes that the prompt has reasoned about, so a human edit will
 * stick until something materially changes.
 */

export type NowItem = {
  /** Section heading, e.g., "Work focus" */
  label: string;
  /** 1-3 sentences. Plain prose, written like you'd tell a friend. */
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
  lastUpdated: "2026-12-30",
  location: "San Diego, California",
  intro:
    "A short record of where my attention is going, at UC San Diego and on the apps I build. Updated when something material changes.",
  items: [
    {
      label: "Institutional AI at UC San Diego",
      body:
        "TritonGPT runs across campus on infrastructure we own. Demand doubles every two or three months. The hard problem has moved from adoption to capacity. November's town hall drew about 600 people. It made the gap obvious: most people don't know what the first click is. December's follow-up ran one tool at a time, step by step. It drew about 400 people from 868 sign-ups. Next is a five-session series through spring, plus a campus AI council that starts meeting in the new year. CalMatters called TritonGPT the most advanced university-controlled AI platform in California.",
    },
    {
      label: "Developer enablement and operational agents",
      body:
        "The TritonAI Harness is the supported build path for campus developers. It ships on a steady cadence rather than in big releases. On-premises inference stays free for administrative work. Cloud routes bill to a chartstring, and a small personal monthly allowance now covers the try-it cases without a budget conversation. Access stopped being the constraint this year. Fluency is the limit now. The team publishes an anonymous usage snapshot, so adoption claims are checkable instead of asserted. Agents handle real work now: offer drafting against peer benchmarks, self-service access requests, leadership questions over institutional data. Dictation, installed through the Harness, is a public pilot now.",
    },
    {
      label: "Shared infrastructure across campuses",
      body:
        "Partner institutions run their own branded assistants on the shared TritonAI platform. Peer campuses now sit in front of the same gateway. GPU capacity for data science, machine learning, and teaching is funded and getting built out under Parasol. On core infrastructure we're adding capacity, not shedding it. More on-premises machines, cloud workloads coming back, and a shorter bridge on the data warehouse. The long-term data platform is still being priced. A research IT group at a peer campus built an agentic software factory against our hosted models and offered to pay for the capacity. Access is on hold until an inter-campus recharge agreement exists, so whether we bill other campuses for inference is still open.",
    },
    {
      label: "Systemwide and national AI governance",
      body:
        "I serve on the inaugural NASH AI Advisory Board, on its Data Infrastructure and Privacy working group. It is the first national AI effort built exclusively for public higher education systems. A systemwide commercial assistant agreement landed in November. Our campus order went in December, and account provisioning is the work now. A second agreement, at much deeper API discounts, has not been signed at the Office of the President. Nothing implements on our side until it is. Both sharpen the case for institutional control. The position doesn't move: one gateway in front of every model, access governed by data classification, metering from day one.",
    },
    {
      label: "The apps I build",
      body:
        "Powder Rush Freeride is live on the App Store: a free snowboard game with six trails, tricks, ghost races and a weekly top 10. Simple Sudoku 1.2 adds iPad support and a Coach that explains one mistake at a time; it is free and ad-free, with 10,000 offline puzzles. Wolf Creek Ski Guide and Purgatory Ski Guide are live for iPhone and Apple Watch, with US 160 and US 550 conditions, offline terrain, run tracking, push alerts, and widgets; Wolf Creek 1.2.2 records on Apple Watch without the iPhone and shares a mountain postcard. Resolution Companion 1.7.2 is live. With Harness Chat 1.6, I can search conversations, filter by project and preview files on my phone. Pocket Relay, a small client for a desktop coding agent, is live. A voice-immersion language app is in TestFlight. Moonhop, a one-tap timing game with nine games and 198 levels, is in TestFlight.",
    },
  ],
};

/**
 * Optional archive of past /now snapshots. Empty for now;
 * the weekly cron may append entries here when it makes a substantive
 * change so visitors can see how the focus has shifted over time.
 */
export const nowArchive: NowSnapshot[] = [];
