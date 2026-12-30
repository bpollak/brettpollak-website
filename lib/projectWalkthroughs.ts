export type ProjectWalkthrough = {
  image: string; imageAlt: string; imageCaption: string; imageWidth: number; imageHeight: number;
  slug: string; title: string; group: string; category: string; status: string; description: string; purpose: string; features: string[]; steps: string[][]; boundary: string; publicUrl?: string; publicLabel?: string; creditUrl?: string; creditLabel?: string;
  /** Optional gallery of additional app screens below the hero image. */
  gallery?: { image: string; alt: string; width: number; height: number; caption: string }[];
};

export const projectWalkthroughs: ProjectWalkthrough[] = [
  {
    "slug": "powder-rush-freeride",
    "image": "/powder-rush-freeride-social.webp",
    "imageAlt": "Powder Rush Freeride social card: a snowboarder in an orange jacket carves through deep powder on a sunlit alpine slope, with snow-capped peaks behind.",
    "imageCaption": "Social card from powderrushfreeride.com. The app screens below show four of the six trails: Glacier Pass, Ember Ridge, Polar Night, and the Summit Park halfpipe.",
    "imageWidth": 1200,
    "imageHeight": 630,
    "title": "Powder Rush Freeride",
    "group": "app-store",
    "category": "Downhill snowboarding game",
    "status": "Live on the App Store \u00b7 v1.0 \u00b7 Free, U.S. only",
    "description": "A free downhill snowboarding and skiing game for iPhone: carve six mountain trails, land tricks, race a ghost or a friend, and chase the weekly top 10. Version 1.0 is live on the U.S. App Store.",
    "purpose": "Most mobile snowboard games ask for an account, a timer, or a new run every few minutes. Powder Rush Freeride is one continuous descent: pick skis or a snowboard, learn to steer with your thumbs, and ride a trail from the gates at the top to the finish \u2014 then replay the best trick at half speed.",
    "features": [
      "Six trails with their own character: Glacier Pass, Ember Ridge, Polar Night, Open Mountain, Summit Park (slopestyle), and High Alpine (big mountain)",
      "Skis or a snowboard, with a Gear screen to tune ride speed, turn strength, and lines",
      "One-thumb steering: tap either side to turn, hold to carve, pull down and release to jump \u2014 no buttons to aim for",
      "Tricks: 360s, front and backflips, grabs, rails, boxes, and the Summit Park halfpipe",
      "Ghost racing against your fastest matching run, Game Center live races, and Quick Match",
      "Half-speed trick replays you can share as a vertical clip or turn into a challenge for a friend",
      "Solo runs work offline; an optional nickname posts scores to each trail's world standings and the weekly competition"
    ],
    "steps": [
      [
        "Pick a trail and your gear",
        "Choose one of six trails and pick skis or a snowboard. Start on the empty practice slope to learn the gestures, then take Glacier Pass first."
      ],
      [
        "Ride the line",
        "Tap either side of the screen to turn and hold to carve. Pull down and release to jump, swipe up for a quick takeoff, and use the blue ramps and rails to add tricks."
      ],
      [
        "Land it, then chase your best",
        "The airtime bar shows when a spin or flip fits. After the run, race the ghost of your fastest matching run, or watch the best trick again at half speed."
      ]
    ],
    "boundary": "Powder Rush Freeride is an independent game, not affiliated with any ski area, and is free on the U.S. App Store as of December 30, 2026. It requires an iPhone on iOS 17 or later and has no ads or third-party analytics. Solo play needs no account; posting a score publishes your nickname, trail, and score, and live races need Game Center and another player on the same build. Terrain draws on USGS 3DEP elevation data. Trails, riders, and scoring are part of a game, not a real-mountain guide.",
    "publicUrl": "https://powderrushfreeride.com/",
    "publicLabel": "Visit the game's website",
    "creditUrl": "https://apps.apple.com/us/app/powder-rush-freeride/id6852504880",
    "creditLabel": "Download on the App Store",
    "gallery": [
      {
        "image": "/powder-rush-freeride-screen-glacier-pass.webp",
        "alt": "Powder Rush Freeride on Glacier Pass: a snowboarder in an orange jacket rides toward a blue jump ramp, with star collectibles on the snow, gates either side, and a gondola crossing the sky.",
        "width": 602,
        "height": 1309,
        "caption": "Glacier Pass: the easy first trail \u2014 follow the stars through the gates to the ramp."
      },
      {
        "image": "/powder-rush-freeride-screen-ember-ridge.webp",
        "alt": "Powder Rush Freeride on Ember Ridge at sunset: a snowboarder in an orange jacket rides toward a jump ramp under a purple and orange sky.",
        "width": 602,
        "height": 1309,
        "caption": "Ember Ridge: a sunset run through 17 gates, with a ramp and a line of stars ahead."
      },
      {
        "image": "/powder-rush-freeride-screen-polar-night.webp",
        "alt": "Powder Rush Freeride on Polar Night: a snowboarder rides a blue-tinted slope with the northern lights glowing above the mountains.",
        "width": 602,
        "height": 1309,
        "caption": "Polar Night: the longest gated trail, under the northern lights."
      },
      {
        "image": "/powder-rush-freeride-screen-summit-park.webp",
        "alt": "Powder Rush Freeride in the Summit Park halfpipe: a snowboarder rides between the curved walls with a crowd along the top and the speed at 72 km/h.",
        "width": 602,
        "height": 1309,
        "caption": "Summit Park: three jumps lead into the halfpipe \u2014 ride up one wall, carry your speed across."
      }
    ]
  },
  {
    "slug": "resolution-companion",
    "image": "/resolution-companion-social.webp",
    "imageAlt": "Resolution Companion: a real app screen showing a reading habit and its two-minute alternative, with the app name and tagline.",
    "imageCaption": "Current social card from resolutioncompanion.com. App screens below show the core Today, Plan, Journey, and Coach flows; version 1.7.2 is live on the App Store.",
    "imageWidth": 1200,
    "imageHeight": 630,
    "title": "Resolution Companion",
    "group": "app-store",
    "category": "AI-powered habit building",
    "status": "Available on iOS as \u201cResolution: Habit Tracker\u201d \u00b7 v1.7.2",
    "description": "An iPhone app for identity-based habit change: define who you're becoming, complete small daily actions, and review progress with an AI coach. Version 1.7.2 is now live on the App Store.",
    "purpose": "Most habit apps count streaks, and one broken streak ends the habit. Resolution Companion starts from identity instead: name who you are becoming, then log small daily actions that reinforce it, with an AI coach in the loop for the days when motivation runs out.",
    "features": [
      "Identity-based plans, not streak counts",
      "One small habit at a time, with a two-minute version of every action",
      "AI Coach: build your starting plan in two steps, then chat-based check-ins",
      "Journey calendar with direct habit editing and recovery for interrupted replies",
      "Plans and progress stay on the device"
    ],
    "steps": [
      [
        "Define who you're becoming",
        "Talk with AI Coach to shape one small habit, then review the plan summary and schedule before your first day."
      ],
      [
        "Act today",
        "Each day shows the next small action, with the full version or its two-minute kickstart. One missed day never erases the record."
      ],
      [
        "Review with the coach",
        "Chat-based check-ins, weekly reviews, and direct habit adjustments from the Journey calendar. Nothing changes until it is confirmed."
      ]
    ],
    "boundary": "Resolution Companion is live on the App Store with a free core and an optional Premium subscription. Plans and actions are stored on the device; the AI coach provides motivational and informational guidance only. Version 1.7.2 is live on the App Store as of December 28, 2026.",
    "gallery": [
      {
        "image": "/resolution-companion-screen-today.webp",
        "alt": "Resolution Companion Today screen showing identity, daily progress, and actions",
        "width": 603,
        "height": 1311,
        "caption": "Today: the daily ring and one or two small actions, each with a two-minute version."
      },
      {
        "image": "/resolution-companion-screen-plan.webp",
        "alt": "Resolution Companion plan summary screen from the two-step AI Coach setup",
        "width": 603,
        "height": 1311,
        "caption": "Your plan, before you start: review the habit and schedule the AI Coach drafted, then begin."
      },
      {
        "image": "/resolution-companion-screen-journey.webp",
        "alt": "Resolution Companion Journey screen with the calendar and notes",
        "width": 603,
        "height": 1311,
        "caption": "Journey: the calendar keeps the record. One missed day never erases the growth."
      },
      {
        "image": "/resolution-companion-screen-coach.webp",
        "alt": "Resolution Companion Coach screen with a conversation and quick review options",
        "width": 603,
        "height": 1311,
        "caption": "Coach: chat-based check-ins, weekly reviews, and plan adjustments you confirm."
      }
    ],
    "publicUrl": "https://resolutioncompanion.com/",
    "publicLabel": "Visit the app's website",
    "creditUrl": "https://apps.apple.com/us/app/resolution-habit-tracker/id6757996708",
    "creditLabel": "Download on the App Store"
  },
  {
    "slug": "horse-racing-companion",
    "image": "/horse-racing-companion-social.jpg",
    "imageAlt": "Horse Racing Companion app banner: neon racetrack light trails over a Del Mar night racing scene, with the tagline Picks backed by data. Not hunches.",
    "imageCaption": "The app's launch banner from the public app site, horseracingcompanion.com.",
    "imageWidth": 1200,
    "imageHeight": 630,
    "title": "Horse Racing Companion",
    "group": "app-store",
    "category": "Independent race-day analysis",
    "status": "Available on iOS \u00b7 v1.0.3 \u00b7 Next meet: Del Mar summer 2027",
    "description": "An independent iPhone app for Del Mar race days: one pick per race with the reasons, every horse's estimated win chance, and a saved record of each final pick beside the official result. Version 1.0.3 added dead-heat grading, the Pool money card showing exotic-pool prices beside the pick, and the Season Pass screen for meet-by-meet access.",
    "purpose": "A day at Del Mar had one frustrating part: the betting window. Horse Racing Companion weighs public odds, past Del Mar results for horses, trainers, jockeys, and post position the same way for every race \u2014 and says so when the information is not there.",
    "features": [
      "One pick per race: Win, Show, or a three-horse Trifecta box",
      "Estimated win chance for every horse in the race",
      "Odds, scratches, and post times rechecked until just before post",
      "Final picks saved before post and kept beside official results",
      "2026 record: 54 of 113 (47.8%) across 13 Bing Crosby cards, 45 of 103 (43.7%) across 13 summer cards",
      "Pool money card: exotic-pool prices beside the pick \u2014 information only, never a bet slip",
      "Del Mar summer 2027 meet included when season passes return"
    ],
    "steps": [
      [
        "Read the day's card",
        "The Races tab lists every Del Mar race with post time, surface, and distance, with the next race first. Live picks open about two hours before first post."
      ],
      [
        "See the pick and the reasons",
        "Each race shows the pick, a confidence meter, and a short explanation, plus every horse with jockey, trainer, odds, and estimated win chance."
      ],
      [
        "Check the record",
        "About two minutes before post the pick is saved. The Results tab shows it beside the official finish, marked Matched or Did Not Match, with a summary for each race day."
      ]
    ],
    "boundary": "Horse Racing Companion is an independent app and is not affiliated with Del Mar Thoroughbred Club. It has no bet slip, wagering account, or connection to a betting operator, and it never places a wager. The tracked 2026 records \u2014 54 of 113 final picks matched (47.8%) across 13 Bing Crosby cards, November 6\u201329, and 45 of 103 (43.7%) across 13 summer cards, August 20 through September 7, with no pick in 16 of 121 settled summer races \u2014 are small samples that do not establish profitability or a betting edge. Del Mar summer and fall 2026 meets are complete. Next meet: summer 2027. For adults 18+.",
    "publicUrl": "https://horseracingcompanion.com/",
    "publicLabel": "Visit the app's website",
    "creditUrl": "https://apps.apple.com/us/app/horse-racing-companion/id6802113749",
    "creditLabel": "Download on the App Store"
  },
  {
    "slug": "steel-city-gameday",
    "image": "/steel-city-gameday.png",
    "imageAlt": "Steel City Gameday with a private Crew room and a live Flash Pick",
    "imageCaption": "Screens from the public app site, steelcitygameday.com, captured September 8, 2026.",
    "imageWidth": 1200,
    "imageHeight": 630,
    "title": "Steel City Gameday",
    "group": "app-store",
    "category": "Sports group experience",
    "status": "Live on the App Store \u00b7 v1.0.13",
    "description": "Join Steel City Public Crew to chat with other Steelers fans on your iPhone, or start a private Crew with friends. Make picks before kickoff and during the game, then see where you stand for the season. Version 1.0.13 keeps your place in Crew chat when you scroll back and reply.",
    "purpose": "Watching the game apart is normal now, but group texts lose the season. Steel City Gameday turns the people you watch with into a Crew and gives every game a scored record that lasts all year.",
    "features": [
      "Steel City Public Crew for all fans and private Crews by invitation",
      "Pregame picks, editable until kickoff and private until they lock",
      "Timed Flash Picks while the game is live",
      "Season standings, receipts, and quarter races",
      "The Wire: Steelers headlines from original publishers, refreshed every 15 minutes"
    ],
    "steps": [
      [
        "Join or start a Crew",
        "Sign in and join Steel City Public Crew without an invitation. You can also start a private Crew and invite the people you watch with."
      ],
      [
        "Make picks before and during the game",
        "Answer pregame questions \u2014 who wins, total points, first touchdown \u2014 then timed Flash Picks while the game is live. Picks stay private until they lock."
      ],
      [
        "Keep the season tally",
        "Correct answers earn points, every game leaves a receipt, and Crew standings carry the season. The Wire keeps Steelers news alongside."
      ]
    ],
    "boundary": "Steel City Gameday is available on the App Store. Chat is free in both public and private Crews. Only private Crews require an invitation. Scored picks, results and standings are free for the first five games you play. After that, you can buy the 2026 Season Pass once for the rest of the season. Picks are for fun, with no wagering, entry fees or cash prizes.",
    "publicUrl": "https://steelcitygameday.com/",
    "publicLabel": "Visit the app's website",
    "creditUrl": "https://apps.apple.com/us/app/steel-city-gameday/id6806732803",
    "creditLabel": "Download on the App Store"
  },
  {
    "slug": "pocket-relay",
    "image": "/pocket-relay-social.png",
    "imageAlt": "Pocket Relay social card: the app's planet mascot beside the line \"Follow and steer your coding agent from your iPhone or iPad.\"",
    "imageCaption": "Social card from pocketrelay.app. The app screens below come from real agent sessions on the app's own public repositories, recorded November 23, 2026.",
    "imageWidth": 1200,
    "imageHeight": 630,
    "title": "Pocket Relay",
    "group": "app-store",
    "category": "Developer tools",
    "status": "Live on the App Store \u00b7 v1.3.0",
    "description": "A free iPhone and iPad app that pairs with Google Antigravity on your own computer, so you can follow your coding agent, approve or deny its actions, and answer its questions away from your desk, at home or anywhere else. Version 1.3.0 is live on the App Store.",
    "purpose": "Coding agents now run for minutes at a time, and they stall the moment they need a person: a command to approve, a question to answer. Pocket Relay puts those moments on your phone, so a long task keeps moving while you are in a meeting or across the room.",
    "features": [
      "A one-line status of what the agent is doing right now",
      "Approve or deny commands and file edits, once or always",
      "Answer the agent's questions and send new prompts, including by voice",
      "Review file changes and watch terminals",
      "Works from anywhere: directly on your Wi-Fi, or through an end-to-end encrypted relay that cannot read your prompts or files"
    ],
    "steps": [
      [
        "Pair your computer",
        "Paste one command on your computer to install the free Pocket Relay Bridge, then scan its QR code. On the same Wi-Fi, a 6-digit code works too."
      ],
      [
        "Hand the agent a task",
        "Start from the phone or the desktop. The status line shows whether the agent is thinking, editing files, running commands, or finished."
      ],
      [
        "Step in when it asks",
        "Approval cards and questions arrive on the phone. Approve once, approve always, or deny, then read the result and the diff when it is done."
      ]
    ],
    "boundary": "Pocket Relay is an independent app, not made by or affiliated with Google. It is free on the App Store as of November 24, 2026, and requires iOS or iPadOS 26 or later. Away from home the phone reaches your computer through an end-to-end encrypted relay that cannot read prompts or files and stores nothing. Prompts and files go only to the AI providers configured on your own computer; the developer does not receive them.",
    "publicUrl": "https://pocketrelay.app/",
    "publicLabel": "Visit the app's website",
    "creditUrl": "https://apps.apple.com/us/app/pocket-relay-for-antigravity/id6837743748",
    "creditLabel": "Download on the App Store",
    "gallery": [
      {
        "image": "/pocket-relay-screen-working.webp",
        "alt": "Pocket Relay in a phone frame, showing the agent editing files while it adds a version flag to the bridge",
        "width": 600,
        "height": 1176,
        "caption": "Status: one line says what the agent is doing, here editing files while it adds a --version flag to the bridge."
      },
      {
        "image": "/pocket-relay-screen-approval.webp",
        "alt": "Pocket Relay in a phone frame: an approval card asking to run the bridge test suite, with Deny, Allow Once, and Always buttons",
        "width": 600,
        "height": 1176,
        "caption": "Approvals: the agent asks before running the test suite, and the answer is one tap."
      },
      {
        "image": "/pocket-relay-screen-finished.webp",
        "alt": "Pocket Relay in a phone frame, showing a finished task with the agent's summary of changes and verification",
        "width": 600,
        "height": 1176,
        "caption": "Finished: the agent's summary of what changed and how it checked the work."
      }
    ]
  },
  {
    "slug": "simple-sudoku",
    "image": "/simple-sudoku-social.webp",
    "imageAlt": "Simple Sudoku social card: the app on an iPhone beside the line \"Sudoku, without ads.\" above a lake, hills, and pine trees at sunset.",
    "imageCaption": "Social card from simplesudokuapp.com. The app screens below are the game and Coach in the Paper, Sage, and Midnight themes.",
    "imageWidth": 1200,
    "imageHeight": 630,
    "title": "Simple Sudoku",
    "group": "app-store",
    "category": "Ad-free puzzle game",
    "status": "Live on the U.S. App Store as \u201cSimple Sudoku: Quiet Nine\u201d \u00b7 v1.2",
    "description": "A free, ad-free Sudoku app for iPhone and iPad: 10,000 puzzles on the device, from Easy to Expert, with hints that explain the logic, saved games, and three themes. Version 1.2 is live on the U.S. App Store with iPad play and Coach, which explains one mistake at a time.",
    "purpose": "Sudoku is a coffee-break habit, and most free puzzle apps interrupt it with an ad, a subscription prompt, or a sign-in. Simple Sudoku keeps the board quiet: 10,000 puzzles stored on the phone, a hint that nudges without solving the square for you, and a saved place for every unfinished game. The app's footer says it plainly: made with love, for Gaby.",
    "features": [
      "10,000 verified puzzles stored on the device, playable offline on iPhone and iPad",
      "Easy, Medium, Hard, and Expert, plus a daily puzzle and a calendar of past days",
      "Saved games keeps every unfinished board, pencil notes included",
      "Hint gives a nudge about where to look, and Show the logic explains the move",
      "Pencil notes, fill-in-all candidates, checkpoints, and undo that brings notes back",
      "Paper, Sage, or Midnight themes, with high contrast, a single-row keypad, and an optional timer",
      "iPad: turn it sideways to move the keypad beside the board, or play with a keyboard",
      "Coach: ask for a nudge, check your pencil notes, or find out where you went wrong \u2014 one mistake at a time, offline",
      "A short captioned tutorial in How to play",
      "No ads, subscriptions, in-app purchases, or accounts \u2014 and no tracking or third-party analytics"
    ],
    "steps": [
      [
        "Pick a puzzle",
        "Choose Easy, Medium, Hard, or Expert, or tap Daily puzzle. Start another board whenever you like; each unfinished one waits in Saved games."
      ],
      [
        "Work the board",
        "Tap a square, then a number. Turn on Notes for pencil marks, save a checkpoint before trying an idea, or tap Hint for a nudge about where to look and the logic behind it."
      ],
      [
        "Ask Coach",
        "Select a square and tap Coach to ask whether the 6 can go there, check your penciled notes, or get a nudge toward the next move. Coach explains the move from the puzzle\u2019s own rules and never gives away the solution."
      ]
    ],
    "boundary": "Simple Sudoku is free on the U.S. App Store as of December 26, 2026 and requires iOS 17 or later. It has no ads, subscriptions, in-app purchases, or accounts; puzzles, hints, statistics, Coach, and the tutorial work offline, and games and preferences stay on the device, with no tracking or third-party analytics. Apple Intelligence on supported iPhones can help interpret typed questions, and the app does not save questions. Because there is no account or sync service, the developer cannot restore a deleted game.",
    "publicUrl": "https://simplesudokuapp.com/",
    "publicLabel": "Visit the app's website",
    "creditUrl": "https://apps.apple.com/us/app/simple-sudoku-quiet-nine/id6852170523",
    "creditLabel": "Download on the App Store",
    "gallery": [
      {
        "image": "/simple-sudoku-screen-paper.webp",
        "alt": "Simple Sudoku in the Paper theme: a Medium puzzle with the selected square highlighted, Undo, Redo, Erase, Notes, and Hint buttons, and a 1\u20139 keypad.",
        "width": 603,
        "height": 1311,
        "caption": "Paper: a Medium puzzle with Notes, Hint, and a keypad a thumb can reach."
      },
      {
        "image": "/simple-sudoku-screen-coach-nudge.webp",
        "alt": "Paper theme. Dashed outlines mark the two empty squares in row 2. Coach asks which two digits are missing.",
        "width": 603,
        "height": 1311,
        "caption": "Coach: Give me a nudge highlights the two empty squares in row 2 and asks which digits are missing."
      },
      {
        "image": "/simple-sudoku-screen-coach-ask.webp",
        "alt": "Midnight theme. Coach circles the 6 in row 6, directly below the selected square in column 7.",
        "width": 603,
        "height": 1311,
        "caption": "Ask Coach: \u201cCan 6 go here?\u201d Coach circles a 6 farther down the column, so the square must be 8."
      },
      {
        "image": "/simple-sudoku-screen-coach-notes.webp",
        "alt": "Sage theme. Coach flags the penciled 6 in row 2, column 7 and offers to remove just that note.",
        "width": 603,
        "height": 1311,
        "caption": "Check my notes: Coach flags the penciled 6 and offers to remove just that note."
      }
    ]
  },
  {
    "slug": "tritonai-harness-chat",
    "image": "/harness-chat-pocket.jpg",
    "imageAlt": "TritonAI Harness Chat on an iPhone: King Triton waves above \"What can I do for you?\" and three suggested requests, under the line \"Your work computer, right in your pocket.\"",
    "imageCaption": "App Store screenshots of the built-in demo, which uses sample answers rather than anyone's real information.",
    "imageWidth": 598,
    "imageHeight": 1300,
    "title": "TritonAI Harness Chat",
    "group": "campus-tools",
    "category": "Mobile companion for UC San Diego staff",
    "status": "Available on iOS \u00b7 v1.6.1 \u00b7 UC San Diego employees",
    "description": "The phone side of the TritonAI Harness: UC San Diego employees ask a question or hand off a task on their iPhone, and the Harness on their Mac or PC does the work, with the answer in one running conversation. Version 1.6 adds search, project filtering, and file previews.",
    "purpose": "Staff do a lot of their work away from a desk: between meetings, on the way across campus, at the end of the day. The Harness already does real work on their computer with their files, calendar, and campus tools. The phone app gives them the same assistant on a second screen, without projects, threads, or model settings to learn.",
    "features": [
      "Ask in your own words; the Harness on your computer does the work",
      "Search chats by project or by words in answers",
      "Filter to phone chats, computer chats, or those that need attention",
      "Preview photos, PDFs, and text files before sending",
      "See when a scheduled request runs next and check recent results",
      "Drafts of emails, agendas, and summaries to copy or send yourself",
      "Attach a photo, document, or share a page from another app",
      "King Triton shows what the assistant is doing and raises a hand when it needs your OK",
      "Notifications that say what a finished request was about",
      "Requests and answers go only to your own computer"
    ],
    "steps": [
      [
        "Connect your computer",
        "Open the TritonAI Harness on your Mac or PC, create a one-time link, and scan it with the phone. Setup takes about two minutes, and a demo with sample answers works before you connect anything."
      ],
      [
        "Ask from your phone",
        "Type or speak a question or a small task, and add a photo, a document, or a page shared from another app if it helps. The Harness on your computer does the work with the files, calendar, and tools it already has, and the answer appears in the conversation."
      ],
      [
        "Stay in charge",
        "King Triton at the top of the chat shows what the assistant is doing and raises a hand when it needs your OK. Approve the step, then review what it wrote. Drafts are for you to send yourself; nothing is sent on your behalf."
      ]
    ],
    "boundary": "TritonAI Harness Chat is free and available to UC San Diego employees on the App Store. It requires the TritonAI Harness (0.4.2 or later) running on a Mac or PC: the computer has to be on with the Harness open, and the phone needs the same Wi-Fi, or Tailscale on both devices to work from anywhere. Version 1.6 is current as of December 14, 2026. Requires iOS 18 or later.",
    "creditUrl": "https://apps.apple.com/us/app/tritonai-harness-chat/id6837802331",
    "creditLabel": "See it on the App Store",
    "gallery": [
      {
        "image": "/harness-chat-answer.jpg",
        "alt": "Harness Chat demo answering \"How do I get reimbursed for a conference trip?\" in three steps with its source linked, and King Triton at the top of the chat",
        "width": 598,
        "height": 1300,
        "caption": "Ask in your own words: a plain answer with the source it came from."
      },
      {
        "image": "/harness-chat-approval.jpg",
        "alt": "Harness Chat showing \"I need your OK to keep going\" and asking \"Open blink.ucsd.edu to look this up?\" with Yes once, No, and Yes and don't ask again buttons",
        "width": 598,
        "height": 1300,
        "caption": "Nothing happens without your OK: the assistant asks before it opens a web page."
      },
      {
        "image": "/harness-chat-draft.jpg",
        "alt": "Harness Chat showing a draft email about timesheets with Copy and Open in Mail buttons, and the note that nothing has been sent",
        "width": 598,
        "height": 1300,
        "caption": "Drafts you copy or open in Mail. Nothing is sent for you."
      },
      {
        "image": "/harness-chat-routines.jpg",
        "alt": "Harness Chat Scheduled screen with a weekday calendar check turned on and ready-made routines: Morning brief, Meeting prep, Needs a reply",
        "width": 598,
        "height": 1300,
        "caption": "Routines that run on your computer while you are away, with answers delivered to the conversation."
      },
      {
        "image": "/harness-chat-ideas.jpg",
        "alt": "Harness Chat Ideas to try screen: two chats to pick up from today, then suggested requests from the computer such as a reimbursement question, a reminder email, and tomorrow's calendar",
        "width": 598,
        "height": 1300,
        "caption": "Ideas for what to ask next: chats to pick up, and requests suggested by your computer."
      },
      {
        "image": "/harness-chat-share.jpg",
        "alt": "Harness Chat with a shared web address and the request \"Summarize this page for me\", asking for an OK before it opens the page",
        "width": 598,
        "height": 1300,
        "caption": "Share a page or a file from another app. It still asks before opening anything."
      },
      {
        "image": "/harness-chat-library.jpg",
        "alt": "Harness Chat Library screen listing three earlier answers, an agenda outline, a reminder email, and reimbursement steps, above a search box",
        "width": 598,
        "height": 1300,
        "caption": "The Library keeps everything it wrote, with search."
      }
    ]
  },
  {
    "slug": "moonhop",
    "image": "/moonhop-home.webp",
    "imageAlt": "Moonhop home screen: the nine games in one list \u2014 Moon Hop, Star Sling, Switchback, Twin Stars, Eclipse, Lane Leap, Gravity Flip, Comet Dash, and Orbit Breaker \u2014 each with its goal and progress.",
    "imageCaption": "Moonhop in the iOS simulator: all nine games in one list, with Daily Hop, Compete, and Bunnies below. Internal TestFlight build 8.",
    "imageWidth": 603,
    "imageHeight": 1311,
    "title": "Moonhop",
    "group": "personal-apps",
    "category": "One-tap arcade game",
    "status": "Internal TestFlight \u00b7 v1.0 build 8",
    "description": "A one-tap timing game for iPhone: tap when the bunny reaches the mint arc and hop a little closer to the moon. Nine games, 198 levels, Daily Hop, and bosses \u2014 in internal TestFlight.",
    "purpose": "Moonhop started from an App Store link and a single instruction: make a better version of this game. It keeps the timing game to its purest form \u2014 one tap decides each jump, and a miss is one tap from a retry \u2014 then builds it out to nine games, a galaxy map, and bosses.",
    "features": [
      "Nine games: Moon Hop (54 levels) plus 18 each of Star Sling, Switchback, Twin Stars, Eclipse, Lane Leap, Gravity Flip, Comet Dash, and Orbit Breaker \u2014 198 levels in all",
      "One tap: jump when the bunny reaches the glowing mint arc, with a gold star for perfect timing",
      "A galaxy map across six themed skies, with 24 bosses and gems to earn",
      "Daily Hop, Game Center Compete, and eight unlockable bunnies",
      "Three-star scoring, instant retry, practice, and a guide for every game",
      "Works offline; progress and iCloud saves carry across devices"
    ],
    "steps": [
      [
        "Pick a game",
        "All nine games sit in one list, each with its goal, your progress, and Resume. Start with Moon Hop, or try a different rhythm like Star Sling, Switchback, or Comet Dash."
      ],
      [
        "Tap on the arc",
        "Tap when the bunny reaches the mint arc to hop. A gold star marks a perfect jump, and each game adds one twist: a second arc, a rotating wheel, a lane switch, or gravity."
      ],
      [
        "Beat the bosses",
        "Clear a world to reach its boss and earn a gem, then unlock more bunnies and bragging rights on Game Center. Daily Hop gives you a fresh challenge each day."
      ]
    ],
    "boundary": "Moonhop is a personal app in internal TestFlight testing on iPhone and is not on the App Store. It has no ads. Progress is saved on the device and in iCloud; Compete and friend challenges use Game Center, and Daily Hop resets each day. The app has not been submitted to App Review.",
    "gallery": [
      {
        "image": "/moonhop-galaxy-map.webp",
        "alt": "Moonhop Galaxy map: Saturn's Rings with levels 1\u20135 completed and the level 6 boss ready, and Meteor Valley locked below it.",
        "width": 390,
        "height": 844,
        "caption": "Galaxy map: six worlds per game, a boss at every sixth level, and a gem for beating it."
      },
      {
        "image": "/moonhop-double-orbit.webp",
        "alt": "Moonhop Star Sling boss 6: a sleeping moon rings two rotating wheels of mint and red segments, with a glowing star ready to fire.",
        "width": 390,
        "height": 844,
        "caption": "Boss 6 in Star Sling: fill the outer wheel, then the inner, and avoid the red shields."
      },
      {
        "image": "/moonhop-bunnies.webp",
        "alt": "Moonhop Bunnies screen: eight bunnies to unlock \u2014 Snow, Astronaut, Ninja, Golden, Galaxy, Shadow, Rainbow, and Legendary Moon \u2014 each with its unlock condition.",
        "width": 390,
        "height": 844,
        "caption": "Bunnies: eight to unlock with stars, bosses, and Daily Hops."
      }
    ]
  },
  {
    "slug": "numbers-game-hq",
    "image": "/project-numbers-game-hq.png",
    "imageAlt": "Numbers Game HQ Waivers screen captured in the iOS simulator",
    "imageCaption": "Actual iOS simulator capture from September 5, 2026. The QA session uses test players and values, not a live league.",
    "imageWidth": 1206,
    "imageHeight": 2622,
    "title": "Numbers Game HQ",
    "group": "personal-apps",
    "category": "Fantasy football",
    "status": "Private iOS app \u00b7 walkthrough",
    "description": "A private iOS app for managing a fantasy-football team, with lineup, waiver, trade, and standings views plus an assistant that can work with league context.",
    "purpose": "Fantasy-football decisions depend on more than one player projection. This project brings team needs, league context, and follow-up into a mobile workspace.",
    "features": [
      "Lineup and roster views",
      "Waiver and trade workflows",
      "League-aware questions",
      "Background processing and notifications"
    ],
    "steps": [
      [
        "Review the team",
        "See the roster and league context before making a decision."
      ],
      [
        "Explore a move",
        "Compare lineup, waiver, or trade options and ask follow-up questions."
      ],
      [
        "Follow the outcome",
        "Use the activity log and notifications to track the work."
      ]
    ],
    "boundary": "This is a private app, not a public download. The simulator capture uses test data and contains no private account information."
  },
  {
    "slug": "student-experience",
    "image": "/project-student-experience.png",
    "imageAlt": "Student Experience web prototype showing its Today view",
    "imageCaption": "Live web prototype captured September 7, 2026. Student records shown are the application\u2019s built-in sample data.",
    "imageWidth": 1280,
    "imageHeight": 900,
    "title": "Student Experience",
    "group": "campus-tools",
    "category": "Student services",
    "status": "Web and mobile prototypes",
    "description": "A student-experience prototype that brings academics, money, campus life, and services into one web portal, alongside a mobile adaptation of UC San Diego Campus Mobile.",
    "purpose": "Students should be able to understand what needs attention without piecing it together across unrelated screens. The web prototype explores a shared view of the day, upcoming work, and next steps.",
    "features": [
      "Daily priorities and next steps",
      "Academic and financial views",
      "Synthetic student scenarios",
      "Companion mobile prototype"
    ],
    "steps": [
      [
        "Start with today",
        "See the next class, upcoming work, and items needing attention."
      ],
      [
        "Review the context",
        "Move into academics, money, campus, or services for more detail."
      ],
      [
        "Find the next step",
        "Explore how a unified experience could guide a student through a task."
      ]
    ],
    "boundary": "The web demonstrator uses sample student records and transactions. It is not a live student system. The mobile prototype adapts the existing UC San Diego Campus Mobile application; my work includes the navigation and flagship experience, building on that team\u2019s code. Live integration and release readiness vary by platform.",
    "publicUrl": "https://ucsd-student-experience.vercel.app/",
    "publicLabel": "Open the sample-data web demo",
    "creditUrl": "https://github.com/UCSD/campus-mobile",
    "creditLabel": "UC San Diego Campus Mobile source"
  },
  {
    "slug": "passports-visitor-management",
    "image": "/project-passports-visitor-management.png",
    "imageAlt": "Passports Visitor Management location check-in screen",
    "imageCaption": "Live visitor check-in entry page captured September 7, 2026.",
    "imageWidth": 1280,
    "imageHeight": 900,
    "title": "Passports Visitor Management",
    "group": "campus-tools",
    "category": "Visitor services",
    "status": "Early web prototype \u00b7 campus service now in production",
    "description": "The early campus visitor-management prototype behind UC San Diego's Passport Services check-in flow, with a location-based entry point and staff queue dashboard.",
    "purpose": "A visitor\u2019s first step should be easy to find. This prototype presents the service location first and gives visitors a clear starting point for check-in.",
    "features": [
      "Location-based check-in",
      "Campus service entry page",
      "Visitor-facing web interface",
      "Employee dashboard entry"
    ],
    "steps": [
      [
        "Choose the location",
        "Start from the service location the visitor is attending."
      ],
      [
        "Begin check-in",
        "Follow the location-specific starting point."
      ],
      [
        "Connect the service workflow",
        "The app also includes an employee-dashboard entry for the staff side of the experience."
      ]
    ],
    "boundary": "This walkthrough documents the early web prototype captured in September 2026. Passport Visitor Management has since moved into campus production at two UC San Diego locations (see the TritonAI portfolio overview). No visitor records are shown here."
  },
  {
    "slug": "school-brief",
    "image": "/project-school-brief-workspace.png",
    "imageAlt": "School Brief dashboard showing attention summaries and parent follow-up controls",
    "imageCaption": "Cropped from the running app on September 7, 2026, with no student data connected. Counts and lists show the empty state.",
    "imageWidth": 1220,
    "imageHeight": 588,
    "title": "School Brief",
    "group": "personal-apps",
    "category": "Family organization",
    "status": "Private web app \u00b7 walkthrough",
    "description": "A private family dashboard that brings assignments, grade reports, and selected school notices into one place through read-only collectors.",
    "purpose": "School information arrives through several systems. This project creates a shared place for a family to review what is coming up and what may need attention.",
    "features": [
      "Assignment overview",
      "Grade-report context",
      "Selected school notices",
      "Private parent access"
    ],
    "steps": [
      [
        "Collect read-only updates",
        "Gather supported school information without submitting work or changing school records."
      ],
      [
        "Review the brief",
        "Bring assignments, reports, and selected notices into the private dashboard."
      ],
      [
        "Plan the follow-up",
        "Use the information to decide what to discuss or check next."
      ]
    ],
    "boundary": "The application is private. The capture shows its dashboard with no student records connected. Collectors are read-only; the app does not submit assignments, send Classroom messages, or change grades."
  },
  {
    "slug": "tritonverify",
    "image": "/project-tritonverify-workspace.png",
    "imageAlt": "TritonVerify agent console showing the verification-session form and policy guidance",
    "imageCaption": "Captured from the running local app on September 7, 2026. The session form is empty and the staff directory is disconnected.",
    "imageWidth": 1280,
    "imageHeight": 900,
    "title": "TritonVerify",
    "group": "campus-tools",
    "category": "Service-desk identity verification",
    "status": "Restricted web prototype",
    "description": "A service-desk prototype for organizing remote identity verification into scoped sessions, email challenges, policy checks, and audit records.",
    "purpose": "Remote identity checks need a consistent process. TritonVerify explores how a service-desk agent can follow a defined verification workflow with a record of the steps taken.",
    "features": [
      "Scoped verification sessions",
      "Email-link challenges",
      "Policy checks and escalation",
      "Audit records"
    ],
    "steps": [
      [
        "Open a session",
        "An authorized agent begins a verification session for a support interaction."
      ],
      [
        "Follow the checks",
        "Apply the configured verification steps and escalation path."
      ],
      [
        "Record the outcome",
        "Retain the workflow outcome and audit events for follow-up."
      ]
    ],
    "boundary": "Agent access is restricted. This walkthrough does not expose identities, challenge links, or staff records, and it does not claim a campus-wide production rollout."
  },
  {
    "slug": "process-discovery",
    "image": "/project-process-discovery-workspace.png",
    "imageAlt": "Process Discovery interview-template editor showing persona, opening line, and interview sections",
    "imageCaption": "Cropped from the running local app on September 7, 2026. This is the built-in administrative-workflow template; no staff interviews are loaded.",
    "imageWidth": 1210,
    "imageHeight": 810,
    "title": "Process Discovery / Fable",
    "group": "campus-tools",
    "category": "Voice interviews",
    "status": "Private web app \u00b7 walkthrough",
    "description": "A voice-interview platform that collects descriptions of administrative work and organizes them into an evidence-backed backlog of possible automation projects.",
    "purpose": "Useful automation starts with understanding the work. This project connects structured interviews with a reviewable set of opportunities and the evidence behind them.",
    "features": [
      "Configurable interview templates",
      "Consent and interview flow",
      "Evidence-backed opportunity backlog",
      "Themes and review reports"
    ],
    "steps": [
      [
        "Set up the interview",
        "Define the questions, scope, and consent process for a campaign."
      ],
      [
        "Understand the work",
        "Collect a participant\u2019s description of recurring tasks and friction."
      ],
      [
        "Review opportunities",
        "Organize findings into themes and possible projects for human review."
      ]
    ],
    "boundary": "The console is invitation-only. This page contains no staff interviews or transcripts. An opportunity in the backlog is a proposal for review, not a decision to automate someone\u2019s work."
  },
  {
    "slug": "tritonai-meeting-scheduler",
    "image": "/project-tritonai-scheduler.png",
    "imageAlt": "TritonAI Meeting Scheduler hero: an assistant for the back-and-forth, coordinating meeting times by email and placing agreed meetings on the calendar",
    "imageCaption": "Captured from the live scheduler page on brettcpollak.com, October 4, 2026.",
    "imageWidth": 1280,
    "imageHeight": 574,
    "title": "TritonAI Meeting Scheduler",
    "group": "campus-tools",
    "category": "Autonomous meeting coordination",
    "status": "Live assistant \u00b7 email-based",
    "description": "A scheduling assistant built with TritonAI that handles meeting coordination by email: it checks my calendar, negotiates times with attendees on its own, and books the agreed meeting with a Zoom link.",
    "purpose": "Scheduling a meeting means rounds of reply-all that nobody enjoys. The assistant carries that back-and-forth itself: I start it on a thread, it works out availability with the attendees, and the calendar invitation follows once everyone required agrees.",
    "features": [
      "Email-first coordination on existing threads",
      "Reads my Exchange calendar and proposes real availability",
      "Negotiates directly with attendees without copying me on every exchange",
      "Books the meeting with a Zoom link once everyone agrees",
      "Asks me when details are unclear; brings me back in after three unsuccessful rounds"
    ],
    "steps": [
      [
        "Start the conversation",
        "I add the assistant to an email thread with the meeting length and a preferred date range."
      ],
      [
        "It coordinates",
        "The assistant checks my calendar and emails available times to the attendees, working through replies until it finds a slot that works for everyone."
      ],
      [
        "The invitation follows",
        "Once everyone required agrees, it re-checks availability and sends the calendar invitation with a Zoom link, and lets me know it is booked."
      ]
    ],
    "boundary": "Meetings fit Monday through Friday, 8 AM to 5 PM Pacific, and are remote unless I specify otherwise. The assistant asks me before proceeding when a detail is missing or a reply is unclear. Email, calendar, and meeting services still handle the information needed to arrange the meeting.",
    "publicUrl": "https://brettcpollak.com/tritonai-meeting-scheduler",
    "publicLabel": "How it works for attendees"
  },
  {
    "slug": "reviewdraft",
    "image": "/project-reviewdraft-workspace.png",
    "imageAlt": "ReviewDraft self-assessment workspace with review-period, goals, and supervisor-feedback fields",
    "imageCaption": "Captured from the running local app on September 7, 2026, with an empty database and disconnected private sources. The form shows the app\u2019s default review period.",
    "imageWidth": 1280,
    "imageHeight": 900,
    "title": "ReviewDraft",
    "group": "experiments",
    "category": "Performance-review drafting",
    "status": "Local prototype \u00b7 walkthrough",
    "description": "A local prototype for drafting staff performance reviews and self-assessments, with an editable document, a conversation panel, and supporting context.",
    "purpose": "Writing a review involves bringing together goals, self-assessments, and specific examples. ReviewDraft explores how those materials can support a draft that a supervisor reviews and edits.",
    "features": [
      "Review and self-assessment flows",
      "Editable drafting canvas",
      "Supporting-context sidebar",
      "Rating and narrative checks"
    ],
    "steps": [
      [
        "Gather the inputs",
        "Start with review-period goals, themes, and a self-assessment."
      ],
      [
        "Work on the draft",
        "Use an editable document alongside a conversation panel and supporting context."
      ],
      [
        "Review before use",
        "Check the narrative against the inputs and retain responsibility for the final assessment."
      ]
    ],
    "boundary": "This is a local proof of concept, not an institutional performance-management service. The self-assessment workspace was run locally for this capture. No employee records or evaluations are shown here."
  },
  {
    "slug": "tritonai-dictation",
    "image": "/tritonai-dictation-social.webp",
    "imageAlt": "TritonAI Dictation windows: a live recording with a waveform beside a sample transcript marked Cleaned, on a dark blue background.",
    "imageCaption": "The Dictation windows, from the public site at tritonai.ucsd.edu/dictation/.",
    "imageWidth": 1200,
    "imageHeight": 630,
    "title": "TritonAI Dictation",
    "group": "campus-tools",
    "category": "Speech-to-text for campus work",
    "status": "Desktop pilot \u00b7 Mac and Windows",
    "description": "System-wide speech-to-text for Mac and Windows, distributed through the TritonAI Harness. Hold a key and speak in any app \u2014 email, chat, documents, forms \u2014 and the words appear at the cursor, cleaned up by an AI model on UC-hosted infrastructure.",
    "purpose": "Typing slows people down most when the words are already in their head: a reply to a colleague, a form field, notes after a meeting. TritonAI Dictation puts voice input into every app on the computer, with filler removal and formatting handled by the same campus AI infrastructure the Harness already uses.",
    "features": [
      "Works in any app: email, chat, documents, and forms",
      "Hold Right Option on a Mac or F8 on Windows, speak, release to insert",
      "AI cleanup removes filler words and false starts",
      "Formatting adapts to the app \u2014 email, chat, or document style",
      "Three languages: English, Spanish, and French",
      "Voice commands for punctuation, new lines, and bullets",
      "Saved shortcuts: record a message and insert it by voice",
      "UC-hosted speech models through the TritonAI Gateway"
    ],
    "steps": [
      [
        "Install through the Harness",
        "Open the TritonAI Harness and paste the setup prompt. The Harness downloads, checks, and opens Dictation, handing it the key it already uses."
      ],
      [
        "Hold a key and speak",
        "Click where you want to write, hold Right Option, and talk. The microphone is usually ready the moment you press."
      ],
      [
        "Release to insert",
        "Your words appear at the cursor with filler sounds removed and formatting applied. You decide when to send."
      ]
    ],
    "boundary": "TritonAI Dictation is a desktop pilot for UC San Diego employees and students with a TritonAI Gateway key. Recordings go through the TritonAI Gateway to UC-hosted speech models. The app keeps no transcript history, and saved vocabulary stays on the computer. The Mac build is signed and notarized; the Windows pilot is unsigned. Requires Apple silicon and macOS 13 or later, or Windows x64 with WebView2.",
    "publicUrl": "https://tritonai.ucsd.edu/dictation/",
    "publicLabel": "Visit the Dictation site"
  },
  {
    "slug": "uc-san-diego-next",
    "image": "/ucsd-next-portal.webp",
    "imageAlt": "UC San Diego Next student portal for a sample student: Fall 2026, week 3, with the next class at the top.",
    "imageCaption": "The sample-data web portal for UC San Diego Next, captured December 2026. The student shown is the app's built-in sample data.",
    "imageWidth": 756,
    "imageHeight": 413,
    "title": "UC San Diego Next",
    "group": "campus-tools",
    "category": "Student mobile experience",
    "status": "Prototype \u00b7 TestFlight testing",
    "description": "A student-experience mobile app for UC San Diego: a unified view of academics, money, campus life, and services on the iPhone, with a voice assistant and live public data including transit schedules, library hours, and campus events.",
    "purpose": "Students piece together their day across half a dozen unrelated apps and portals. UC San Diego Next brings academics, finances, campus services, and daily logistics into one place, with a voice assistant that can answer campus questions without navigating menus.",
    "features": [
      "Today view: next class, upcoming work, and items needing attention",
      "Academics: grades, course sources, and a final-exam calculator",
      "Live campus data: Triton Transit and MTS schedules, library hours, campus events",
      "Voice assistant: ask campus questions in your own words",
      "Walking-time wayfinding between campus locations",
      "Web portal and native iOS app maintained in parity"
    ],
    "steps": [
      [
        "Start with today",
        "See the next class, upcoming assignments, and anything that needs attention \u2014 holds, payments, or deadlines \u2014 in one view."
      ],
      [
        "Dig into the detail",
        "Move into Academics for grades and course work, Money for account and aid, Campus for transit, library, and events, or Services for advising and support."
      ],
      [
        "Ask by voice",
        "Tap the voice assistant and ask a campus question. The answer draws on campus sources and says where it came from."
      ]
    ],
    "boundary": "UC San Diego Next is a prototype in TestFlight testing. It uses sample student records and transactions, not live student data. The companion web portal is available at the demo link. The voice assistant provides informational answers only. Live integration and release readiness are still in progress.",
    "publicUrl": "https://ucsd-student-experience.vercel.app/",
    "publicLabel": "Open the sample-data web demo"
  },
  {
    "slug": "wolf-creek-ski-guide",
    "image": "/wolf-creek-ski-guide-social.webp",
    "imageAlt": "Wolf Creek Ski Guide social card: a skier in a red jacket turns through powder in the trees beneath the words Colorado / The San Juans, Wolf Creek.",
    "imageCaption": "Social card from wolfcreekskiguide.com. The app screens below come from the app site's own preview captures, taken with sample conditions.",
    "imageWidth": 1200,
    "imageHeight": 630,
    "title": "Wolf Creek Ski Guide",
    "group": "app-store",
    "category": "Ski-day guide",
    "status": "Live on the App Store \u00b7 v1.2.2 \u00b7 Free, U.S. only",
    "description": "An independent iPhone and Apple Watch guide to Wolf Creek Ski Area in Colorado: check the drive over US 160, compare snow and grooming, preview four runs in 3D, and record your ski day. Version 1.2.2 is live on the U.S. App Store, free \u2014 record on Apple Watch without your iPhone nearby, save workouts to Apple Health, and share a mountain postcard of your runs, vertical feet, and distance. Push alerts, widgets, and the Know before you go card are included.",
    "purpose": "Wolf Creek starts at the pass: whether the day happens depends on US 160, and once you are on the mountain the snow report, lifts, and grooming notices are spread across several places. This guide puts the drive, the mountain, and your own runs in one app that keeps working when service drops.",
    "features": [
      "Mountain postcard: share your day\u2019s runs, vertical feet, and distance \u2014 and see which run had the biggest drop on multi-run days",
      "Apple Watch recording without your iPhone nearby; totals sync to My Day when you reconnect",
      "Save workouts to Apple Health, including past ski days, with a chance to confirm times and check for duplicates first",
      "Know before you go: a US 160 closure, chain law, weather advisory, heavy snow, or lift hold opens at the top of the app",
      "Drive the pass: US 160 road reports, restrictions, and scheduled work from COtrip, with alerts for either approach and notice ahead of a scheduled full closure",
      "Snow and weather: new snowfall, base and summit depths, an hourly forecast, and base, summit, and lift-line cameras",
      "Push alerts for fresh snow, lift and terrain openings, and US 160, plus widgets for the Home Screen, Lock Screen, and Apple Watch face",
      "Terrain: tap a lift area to see its lifts, with lift colors only when a report named that lift in the last two hours",
      "First Descent: preview four runs in 3D as a skier or snowboarder, offline",
      "My Day: runs, vertical drop, and distance on iPhone, day history with editable dates, and a paired Apple Watch view \u2014 GPS samples stay on the phone",
      "Trip details and offline maps: ticket estimates, Local Appreciation dates, food, lessons, rentals, Nordic trails, meeting spots, and your parking row"
    ],
    "steps": [
      [
        "Plan the drive",
        "Choose Pagosa Springs or South Fork and set a time to be ready to ski. The planner checks your direction on US 160, shows COtrip road reports, restrictions, and scheduled work, and can alert you to closures and chain requirements."
      ],
      [
        "Check the mountain",
        "See new snowfall, base and summit depths, the forecast for the next few hours, and the cameras. Open an area to explore its lifts and filter groomed runs by difficulty."
      ],
      [
        "Record your day",
        "Start My Day to estimate runs, vertical drop, and distance \u2014 on the phone, or on a paired Apple Watch without the phone nearby. Progress shows on the Lock Screen, and you can save a meeting spot and your parking row before you split up."
      ]
    ],
    "boundary": "Wolf Creek Ski Guide is an independent app and is not affiliated with Wolf Creek Ski Area or the Colorado Department of Transportation. It is free on the U.S. App Store as of December 21, 2026, requires iOS 17 or later, and has no account, subscription, or ads. Conditions change quickly: check report times, posted signs, and ski patrol instructions, and check the official road report before you drive. Road alert enrollment is limited, and alerts can be delayed or missed. Guest reports are unverified, and the run previews are for orientation only \u2014 they cannot show current hazards or establish that a run is open.",
    "publicUrl": "https://wolfcreekskiguide.com/",
    "publicLabel": "Visit the app's website",
    "creditUrl": "https://apps.apple.com/us/app/wolf-creek-ski-guide/id6849562461",
    "creditLabel": "Download on the App Store",
    "gallery": [
      {
        "image": "/wolf-creek-ski-guide-drive.webp",
        "alt": "Wolf Creek Ski Guide Getting there screen showing the pass observation, COtrip road surface from Pagosa Springs, and scheduled work",
        "width": 600,
        "height": 1306,
        "caption": "Getting there: COtrip conditions for your side of US 160, with the pass observation and a morning briefing."
      },
      {
        "image": "/wolf-creek-ski-guide-first-descent.webp",
        "alt": "Wolf Creek Ski Guide First Descent 3D preview of the Looky Loo run from a snowboarder's view",
        "width": 600,
        "height": 1304,
        "caption": "First Descent: preview four runs in 3D as a skier or snowboarder, offline."
      },
      {
        "image": "/wolf-creek-ski-guide-powder.webp",
        "alt": "Wolf Creek Ski Guide Powder Window showing forecast snow by time of day beside a winter weather advisory",
        "width": 600,
        "height": 1305,
        "caption": "Powder Window: forecast snow by time of day and elevation, with weather by the hour."
      },
      {
        "image": "/wolf-creek-ski-guide-watch.webp",
        "alt": "Wolf Creek Ski Guide on Apple Watch showing six runs, 6,043 feet of vertical, and base conditions",
        "width": 416,
        "height": 496,
        "caption": "Apple Watch: runs, vertical, and base conditions during the day, synced from the paired iPhone."
      }
    ]
  },
  {
    "slug": "purgatory-ski-guide",
    "image": "/purgatory-ski-guide-social.webp",
    "imageAlt": "Purgatory Ski Guide social card: a mid-century-style illustration of skiers and an orange chairlift below snow-covered peaks and a large sun.",
    "imageCaption": "Social card from purgatoryskiguide.com, a crop of the site's Needles illustration. The app screens below come from the App Store listing.",
    "imageWidth": 1200,
    "imageHeight": 630,
    "title": "Purgatory Ski Guide",
    "group": "app-store",
    "category": "Ski-day guide",
    "status": "Live on the App Store \u00b7 v1.1.1 \u00b7 Free, U.S. only",
    "description": "An independent iPhone and Apple Watch guide to Purgatory Resort near Durango, Colorado: US 550 conditions for your approach, snow and grooming, an offline terrain map, and a My day plan to share with your group. Version 1.1.1 is live on the U.S. App Store, free, and now shows snow totals when the resort reports 72-hour snowfall and keeps yesterday\u2019s report until the new one arrives.",
    "purpose": "Purgatory starts on US 550, and the day depends on which side you come from: Durango to the south or Silverton over the pass. This guide puts the road, the snow report, the mountain, and the village in one app \u2014 built on the same template as Wolf Creek Ski Guide, with a free accountless app and a ten-minute conditions refresh.",
    "features": [
      "Before you drive: US 550 reports for your approach \u2014 Durango or Silverton \u2014 with closures and traction restrictions from COtrip",
      "Snow and weather: 24- and 48-hour snowfall, base depth, and an hourly National Weather Service forecast near the base, with the time on every report",
      "Optional push alerts for US 550 restrictions, weather, fresh snow thresholds, pinned lift changes, and resort announcements, checked about every 10 minutes",
      "Terrain: a partial mountain map saved for offline use, trails filtered by difficulty and grooming, favorite lifts pinned, and runs marked skied",
      "Village: dining options, ticket offers, lessons and activities, and resort cameras",
      "My day: an itinerary to share with your group, a one-time meeting pin, trip reminders, and parking notes that stay private",
      "Record your day: runs, distance, and vertical estimated on iPhone, with totals on the Lock Screen or a paired Apple Watch \u2014 the route is never saved",
      "A conditions widget for the Home Screen"
    ],
    "steps": [
      [
        "Check the road",
        "Choose Durango or Silverton and see US 550 reports for that approach, from closures and traction restrictions to the road surface and its operator timestamp. Turn on road alerts before you leave and check COtrip while parked."
      ],
      [
        "Pick your first run",
        "Open Terrain for the offline mountain map, filter trails by difficulty and grooming, and star a lift to follow its status. Compare dining and ticket offers in Village before you commit."
      ],
      [
        "Track the day",
        "Start recording on iPhone to estimate runs, distance, and vertical. Watch totals on the Lock Screen or a paired Apple Watch, share a meeting pin before you split up, and keep trip reminders on the phone."
      ]
    ],
    "boundary": "Purgatory Ski Guide is an independent app, unaffiliated with Purgatory Resort or CDOT. It is free on the U.S. App Store as of December 24, 2026, requires iOS 17 or later, and has no account or subscription. The terrain map is partial and reports can be delayed; confirm travel conditions with COtrip, and follow posted signs, closures, and patrol directions on the mountain. Push alerts refresh about every 10 minutes and can arrive late or be missed, and trip reminders stay on the iPhone. Location is optional: recording uses iPhone GPS while the screen is locked and can increase battery use, and the app saves totals without saving your route.",
    "publicUrl": "https://purgatoryskiguide.com/",
    "publicLabel": "Visit the app's website",
    "creditUrl": "https://apps.apple.com/us/app/purgatory-ski-guide/id6850788979",
    "creditLabel": "Download on the App Store",
    "gallery": [
      {
        "image": "/purgatory-ski-guide-today.webp",
        "alt": "Purgatory Ski Guide Today screen: a base forecast of 25\u00b0F with a chance of snow showers, 6 inches of new snow in 24 hours, a 24-inch base, and 10 of 12 lifts open.",
        "width": 598,
        "height": 1300,
        "caption": "Today: the base forecast and snow totals, lifts and trails open, and US 550 for your approach."
      },
      {
        "image": "/purgatory-ski-guide-terrain.webp",
        "alt": "Purgatory Ski Guide Terrain screen with the Beginner and Groomed only filters set, recommending the Apprentice run in the Columbine beginner area.",
        "width": 598,
        "height": 1300,
        "caption": "Terrain: filter by difficulty and grooming, and see which lifts serve the run."
      },
      {
        "image": "/purgatory-ski-guide-us550.webp",
        "alt": "Purgatory Ski Guide US 550 screen for the Durango approach: COtrip road surface from Durango to the ski area, and a Find your car section with Save car at my location.",
        "width": 598,
        "height": 1300,
        "caption": "US 550: COtrip road reports for the Durango or Silverton approach, with your parking row kept on the phone."
      },
      {
        "image": "/purgatory-ski-guide-watch.webp",
        "alt": "Purgatory Ski Guide on Apple Watch: vertical and runs recorded today, with a Start on iPhone button.",
        "width": 416,
        "height": 496,
        "caption": "Apple Watch: vertical and runs for the day, synced from the paired iPhone."
      }
    ]
  },
  {
    "slug": "immerse",
    "image": "/immerse-scene.webp",
    "imageAlt": "Immerse live scene: an Order at the caf\u00e9 conversation in Ciudad de M\u00e9xico, with the spoken exchange in Spanish and the Live indicator.",
    "imageCaption": "Immerse in the iOS simulator: an Order at the caf\u00e9 scene in Mexico City, with the app's sample session.",
    "imageWidth": 598,
    "imageHeight": 1300,
    "title": "Immerse",
    "group": "personal-apps",
    "category": "Language immersion",
    "status": "TestFlight \u00b7 v0.2.0",
    "description": "A voice-immersion iPhone app for learning a language by living through it: live voice scenes in a foreign city \u2014 a caf\u00e9, a pharmacy, an apartment viewing \u2014 spoken in the target language, with corrections after the scene. In internal TestFlight.",
    "purpose": "Language apps teach vocabulary; a trip asks for a conversation. Immerse drops you into the everyday scenes of a city and has you talk your way through them by voice, with a short recap of what worked and what to say better next time.",
    "features": [
      "Live voice scenes: order at the caf\u00e9, shop at the market, visit the pharmacy, dinner out, take a taxi, view an apartment, and more",
      "Eight languages, each set in a city: Spanish in Mexico City, French in Lyon, Italian in Bologna, German in Berlin, Portuguese in S\u00e3o Paulo, Japanese in Osaka, Korean in Seoul, Mandarin in Taipei",
      "A four-minute placement chat that finds your level",
      "Scene recaps: what worked, what to say better next time, and the phrases you heard",
      "English on request: ask aloud what was said and the character repeats it in English, then the target language",
      "Guided sessions work by ear with minimal screen use, including with the screen locked"
    ],
    "steps": [
      [
        "Pick a city",
        "Choose the language you are working on and the city it is set in, or take the placement chat first to find your level."
      ],
      [
        "Talk your way through a scene",
        "Start a scene and speak out loud. The character answers in the target language, and the scene ends on its own \u2014 or say that you want to stop."
      ],
      [
        "Review after the scene",
        "See what worked, what to say better next time, and the phrases you heard, then run the scene again."
      ]
    ],
    "boundary": "Immerse is a personal app in internal TestFlight testing on iOS and is not on the App Store. Voice sessions use Google's Gemini Live model through a Cloudflare Worker that holds the API key and mints single-use session tokens. App Store readiness and on-device testing are still in progress.",
    "gallery": [
      {
        "image": "/immerse-city.webp",
        "alt": "Immerse city screen for Ciudad de M\u00e9xico: the placement chat and scenes including Order at the caf\u00e9, Shop at the market, and At the pharmacy",
        "width": 598,
        "height": 1300,
        "caption": "A city: the placement chat and scenes by CEFR level."
      },
      {
        "image": "/immerse-feedback.webp",
        "alt": "Immerse scene recap: what worked, say it better next time, phrases you heard, and a level up from A1 to A2",
        "width": 598,
        "height": 1300,
        "caption": "After the scene: what worked, what to say better next time, and the phrases you heard."
      }
    ]
  }
];
