export interface MediaItem {
  publication: string;
  title: string;
  url: string;
  date: string; // ISO 'YYYY-MM-DD' — used for sorting AND the year-by-year chart
  category: 'article' | 'interview' | 'whitepaper' | 'speaking' | 'award';
}

// This array is the single source of truth for the /media page. To update the
// page, add or edit entries here. Nothing else needs to change. The hero stats
// (indexed items, talks, coverage span) and the "record by format / activity by
// year" graphic (MediaArchiveChart in app/media/page.tsx) are all computed from
// this data at build time, so they stay accurate automatically on the next
// deploy. Keep `date` as a real ISO date and `category` to one of the five
// allowed values, or the chart math will be off.
export const mediaItems: MediaItem[] = [
{
    publication: 'ASU+GSV Summit 2027',
    title: 'Speaker, session to be announced',
    // GSV now lists Brett in the public 2027 speaker lineup (April 4-7, 2027,
    // Manchester Grand Hyatt San Diego). The session title and format are not
    // announced yet — replace this title once the 2027 agenda publishes.
    url: 'https://asugsvsummit.com/speakers/brett-pollak',
    date: '2027-04-04',
    category: 'speaking'
  },

{
    publication: 'Campus Technology Insider',
    title: 'Supporting Citizen Developers and AI Innovation at UC San Diego',
    url: 'https://campustechnology.com/podcasts/2026/11/supporting-citizen-developers-and-ai-innovation-at-uc-san-diego.aspx',
    date: '2026-11-23',
    category: 'interview'
  },

{
    publication: 'CalMatters',
    title: "Why California's universities are setting up their own AI data centers",
    url: 'https://calmatters.org/education/higher-education/2026/11/california-colleges-ai/',
    date: '2026-11-23',
    category: 'article'
  },

{
    publication: 'UC San Diego Today',
    title: "UC San Diego's Halıcıoğlu School Expands AI Computing Infrastructure to Address Critical Shortages",
    url: 'https://today.ucsd.edu/story/uc-san-diegos-halcolu-school-expands-ai-computing-infrastructure-to-address-critical-shortages',
    date: '2026-11-03',
    category: 'article'
  },

{
    publication: 'UC San Diego Today',
    title: 'Learn Today, Build Tomorrow',
    url: 'https://today.ucsd.edu/story/learn-today-build-tomorrow',
    date: '2026-10-07',
    category: 'article'
  },

{
    publication: 'NASH',
    title: 'NASH Launches First National AI Advisory Board Built Exclusively for Public Higher Education Systems',
    url: 'https://nash.edu/2026/09/nash-launches-first-national-ai-advisory-board-built-exclusively-for-public-higher-education-systems/',
    date: '2026-09-22',
    category: 'article'
  },

{
    publication: 'My Robot Teacher',
    title: "Ep. 17: Why UC San Diego Runs Its Own AI: Chancellor Pradeep Khosla on Higher Education's Future",
    url: 'https://calearninglab.org/myrobotteacher/ep-17/',
    date: '2026-08-19',
    category: 'interview'
  },

{
    publication: 'EDUCAUSE',
    title: 'Member QuickTalk: The Next Data Decision — What Institutions Should Focus on in Their Data Journey',
    url: 'https://events.educause.edu/member-quicktalks/2026/the-next-data-decision-what-institutions-should-focus-on-in-their-data-journey',
    date: '2026-08-10',
    category: 'speaking'
  },

{
    publication: 'Higher Ed AI Playbook',
    title: "2.5 Hours to 11 Minutes, 60,000 Transcripts at 98%, 17 Models Under One Roof: Inside UC San Diego's Build-It-Yourself AI Strategy",
    url: 'https://www.higheredaiplaybook.com/p/25-hours-to-11-minutes-60000-transcripts',
    date: '2026-08-03',
    category: 'article'
  },

{
    publication: 'Inside Higher Ed',
    title: 'A Call to Meet the Moment at NACUBO',
    url: 'https://www.insidehighered.com/news/business/financial-health/2026/07/23/call-meet-moment-nacubo',
    date: '2026-07-23',
    category: 'article'
  },

{
    publication: 'NACUBO 2026 Annual Meeting',
    title: 'The AI Investment Decision: Building, Buy, or Shared Services?',
    url: 'https://www.nacubo.org/Events/2026/NACUBO-2026-Annual-Meeting',
    date: '2026-07-20',
    category: 'speaking'
  },

{
    publication: 'Higher Ed AI Playbook',
    title: 'UC San Diego Built Its Own AI — and Now Sells It to Berkeley',
    url: 'https://www.higheredaiplaybook.com/p/uc-san-diego-built-its-own-ai-and',
    date: '2026-07-08',
    category: 'article'
  },

{
    publication: 'Higher Ed AI Playbook',
    title: 'Adoption Without Authority: What 50,000 Students and Faculty Just Revealed',
    url: 'https://higheredaiplaybook.substack.com/p/adoption-without-authority-what-50000',
    date: '2026-07-13',
    category: 'article'
  },

{
    publication: 'TechTalk Summits',
    title: 'From AI Pilots to Enterprise Platforms: Building Secure, Governed AI at Scale',
    // techtalksummits.com expired and is now a parked GoDaddy domain, so this
    // points at the organizer's own LinkedIn announcement of the June 4, 2026
    // San Diego Technology Executive Summit. Swap back if they relaunch a site.
    url: 'https://www.linkedin.com/posts/tech-talk-summits_sandiegotech-californiatech-socaltech-activity-7466142470750334976-9CwX',
    date: '2026-06-04',
    category: 'speaking'
  },

{
    publication: 'UC AI Council Webinar Series',
    title: 'The AI Roadmap — Driving from Idea to Innovation',
    // The Zoom registration links for this series now return 404, so this
    // points at UCOP's recap page, which names the panel and links the
    // session recordings.
    url: 'https://link.ucop.edu/2026/11/02/watch-recordings-from-the-ai-literacy-and-launch-webinar-series/',
    date: '2026-05-21',
    category: 'speaking'
  },

{
    publication: 'Constellation Research',
    title: 'Business Transformation 150™ 2026–2027',
    url: 'https://www.constellationr.com/communities/business-transformation-150/2026-2027',
    date: '2026-05-12',
    category: 'award'
  },

{
    publication: 'CIO.com',
    title: 'How poor data foundations can undermine AI success',
    url: 'https://www.cio.com/article/4158048/how-poor-data-foundations-can-undermine-ai-success.html',
    date: '2026-04-17',
    category: 'article'
  },

{
    publication: 'ASU+GSV Summit',
    title: 'Shared AI at Scale: Developed by Universities for Universities',
    url: 'https://www.asugsvsummit.com/schedule/shared-ai-at-scale-developed-by-universities-for-universities',
    date: '2026-04-14',
    category: 'speaking'
  },

{
    publication: 'University of California News',
    title: 'What does it mean to learn with AI?',
    url: 'https://www.universityofcalifornia.edu/news/what-does-it-mean-learn-ai',
    date: '2026-04-09',
    category: 'article'
  },

{
    publication: 'Ithaka S+R',
    title: 'AI Adoption in Research Administration at Emerging Research Institutions',
    url: 'https://sr.ithaka.org/publications/ai-adoption-in-research-administration-at-emerging-research-institutions',
    date: '2026-03-30',
    category: 'whitepaper'
  },

{
    publication: 'CCW Emerging Tech Exchange',
    title: 'CCW Emerging Tech Exchange - San Diego',
    url: 'https://www.ccwexchangefebruary.com/agenda/session/1819201',
    date: '2026-02-04',
    category: 'speaking'
  },

{
    publication: 'Ithaka S+R',
    title: "Human Values and AI Adoption in the Research Enterprise",
    url: 'https://sr.ithaka.org/blog/human-values-and-ai-adoption-in-the-research-enterprise/',
    date: '2026-01-15',
    category: 'article'
  },

{
    publication: 'UC San Diego Magazine',
    title: 'TritonGPT is Here and Ready to Help',
    url: 'https://today.ucsd.edu/story/tritongpt-is-here-and-ready-to-help',
    date: '2025-11-21',
    category: 'article'
  },

{
    publication: 'EDUCAUSE Webinar',
    title: 'Business-Centric AI: From Problem Definition to Adoption',
    url: 'https://events.educause.edu/webinar/2025/business-centric-ai-from-problem-definition-to-adoption',
    date: '2025-09-10',
    category: 'speaking'
  },

{
    publication: 'Forbes',
    title: "Why Faculty Hold The Keys To Higher Ed's AI Digital Transformation",
    url: "https://www.forbes.com/sites/avivalegatt/2025/08/10/why-faculty-hold-the-keys-to-higher-eds-ai-digital-transformation/",
    date: '2025-08-10',
    category: 'article'
  },

{
    publication: "CIO.com",
    title: "Unpacking UC San Diego's use of LLMs to boost access to knowledge",
    url: "https://www.cio.com/article/4032770/unpacking-uc-san-diegos-use-of-llms-to-boost-access-to-knowledge.html",
    date: '2025-08-08',
    category: 'interview'
  },

{
    publication: 'CIO 100 Awards',
    title: '2025 CIO 100 Award — UC San Diego, for TritonGPT',
    url: 'https://www.accessnewswire.com/newsroom/en/publishing-and-media/cio-celebrates-innovations-in-business-technology-with-2025-cio-100-and-hall-o-1003895',
    date: '2025-03-24',
    category: 'award'
  },

{
    publication: 'LinkedIn',
    title: 'Workplace Technology & Infrastructure Services Updates',
    url: 'https://www.linkedin.com/pulse/workplace-technology-infrastructure-services-updates-brett-pollak-arejc',
    date: '2025-06-06',
    category: 'article'
  },

{
    publication: 'UC Berkeley AI Hub',
    title: 'BearGPT Enterprise Assistants (Official Deployment Page)',
    url: 'https://ai.berkeley.edu/beargpt',
    date: '2025-06-01',
    category: 'article'
  },

{
    publication: 'EdTech Magazine',
    title: 'UC San Diego Launches TritonGPT Generative AI Tool',
    url: 'https://edtechmagazine.com/higher/article/2025/05/uc-san-diego-launches-tritongpt-generative-ai-tool',
    date: '2025-05-22',
    category: 'article'
  },

{
    publication: 'EdTech Magazine',
    title: 'Effective AI Requires Effective Data Governance',
    url: 'https://edtechmagazine.com/higher/article/2025/05/effective-ai-requires-effective-data-governance',
    date: '2025-05-20',
    category: 'article'
  },

{
    publication: 'Everyday I AI (YouTube)',
    title: 'Everyday I AI, Ep. 36: Hiring Flow Pt. 2 — Job Posting, Advertising & Interview Questions',
    url: 'https://www.youtube.com/watch?v=QcS-TfZ_5n0',
    date: '2025-05-06',
    category: 'interview'
  },

{
    publication: 'Everyday I AI (YouTube)',
    title: 'Everyday I AI, Ep. 35: Hiring Flow Pt. 1 — Job Descriptions',
    url: 'https://www.youtube.com/watch?v=tHsWa4vBkU0',
    date: '2025-04-30',
    category: 'interview'
  },

{
    publication: 'GovTech Industry Insider',
    title: 'San Diego Area Colleges Band Together on AI',
    url: 'https://www.govtech.com/education/higher-ed/asu-gsv-2025-san-diego-area-colleges-band-together-on-ai',
    date: '2025-04-22',
    category: 'article'
  },

{
    publication: 'Internet2 Community Blog',
    title: "Unlocking Institutional Insights: Discover UC San Diego's TritonGPT Journey",
    url: 'https://internet2.edu/discover-uc-san-diegos-tritongpt-journey/',
    date: '2025-04-03',
    category: 'article'
  },

{
    publication: 'GovTech',
    title: 'UC Irvine, UC San Diego Launch Campuswide AI Programs',
    url: 'https://insider.govtech.com/california/news/uc-irvine-uc-san-diego-launch-campuswide-ai-programs',
    date: '2025-03-20',
    category: 'article'
  },

{
    publication: 'EDUCAUSE Review',
    title: 'Ushering in a New Era of AI-Driven Data Insights at UC San Diego',
    url: 'https://er.educause.edu/articles/2025/2/ushering-in-a-new-era-of-ai-driven-data-insights-at-uc-san-diego',
    date: '2025-02-20',
    category: 'article'
  },

{
    publication: 'Verizon / Chronicle',
    title: 'Protecting Your Campus in the AI Era (White Paper)',
    url: 'https://www.verizon.com/business/resources/whitepapers/protecting-your-campus-ai-era.pdf',
    date: '2025-02-10',
    category: 'whitepaper'
  },

{
    publication: 'Little Hoover Commission',
    title: 'Artificial Intelligence and California State Government (Report #284)',
    url: 'https://lhc.ca.gov/report/artificial-intelligence-and-state-government/',
    date: '2025-01-05',
    category: 'whitepaper'
  },

{
    publication: 'SDSU News',
    title: "SDSU, UC San Diego and SD Community College District's Equitable AI Alliance",
    url: "https://aaai.sdsu.edu/initiatives/equitable-ai-alliance",
    date: '2024-11-25',
    category: 'article'
  },

{
    publication: 'EDUCAUSE Annual Conference 2024',
    title: 'Overcoming the AI Stalemate in Higher Ed: Empowering Campus Adoption through Tailored Solutions',
    url: 'https://events.educause.edu/annual-conference/2024/agenda/overcoming-the-ai-stalemate-in-higher-ed-empowering-campus-adoption-through-tailored-solutions',
    date: '2024-10-22',
    category: 'speaking'
  },

{
    publication: 'UC Tech News',
    title: 'TritonGPT webinar recap: democratizing AI for UC San Diego and the broader higher education community',
    url: 'https://uctechnews.ucop.edu/tritongpt-webinar-recap-democratizing-ai-for-uc-san-diego-and-the-broader-higher-education-community/',
    date: '2024-09-27',
    category: 'article'
  },

{
    publication: 'UC San Diego',
    title: 'TritonGPT Webinar: Democratizing GPT for Higher Education',
    url: 'https://uctechnews.ucop.edu/event-tritongpt-uc-san-diegos-ai-powered-support-tool-register-now/',
    date: '2024-09-05',
    category: 'speaking'
  },

{
    publication: 'Internet2',
    title: 'TritonGPT: The Future of AI-Powered Support at UC San Diego',
    url: 'https://www.youtube.com/watch?v=ObM_S_01bX4',
    date: '2024-06-20',
    category: 'article'
  },

{
    publication: 'IdeaScale Blog',
    title: "All About UC San Diego's In-House AI Assistant, Triton GPT",
    url: 'https://ideascale.com/blog/triton-gpt/',
    date: '2024-06-04',
    category: 'article'
  },

{
    publication: 'UC Tech News',
    title: 'TritonGPT: Shaping the Future at UC San Diego Through Student Innovation',
    url: 'https://uctechnews.ucop.edu/tritongpt-shaping-the-future-at-uc-san-diego-through-student-innovation/',
    date: '2024-05-30',
    category: 'article'
  },

{
    publication: 'GovTech',
    title: 'Meet TritonGPT: AI That Loves Tedious University Tasks',
    url: 'https://www.govtech.com/education/higher-ed/meet-tritongpt-ai-that-loves-tedious-university-tasks',
    date: '2024-05-24',
    category: 'article'
  },

{
    publication: 'EAB',
    title: 'How to craft an AI acceptable use policy to protect your campus today',
    url: 'https://eab.com/resources/blog/strategy-blog/craft-ai-acceptable-use-policy-protect-campus/',
    date: '2024-05-01',
    category: 'article'
  },

{
    publication: 'BestColleges',
    title: 'Campus-GPT: How 2 University of California Campuses Are Designing Their Own Specialized AI Tools',
    url: 'https://www.bestcolleges.com/news/uc-san-diego-irvine-design-specialized-ai-tools/',
    date: '2024-04-24',
    category: 'article'
  },

{
    publication: 'ASU GSV Summit',
    title: 'Poster Session',
    url: 'https://www.asugsvsummit.com/speakers/brett-pollak',
    date: '2024-04-15',
    category: 'speaking'
  },

{
    publication: 'UC Berkeley AI Community',
    title: 'TritonGPT Presentation & Demo, UC Berkeley AI Community',
    url: 'https://www.youtube.com/watch?v=lppSGaYPODk',
    date: '2024-03-21',
    category: 'speaking'
  },

{
    publication: 'UCSD Today',
    title: 'Say Hello to TritonGPT',
    url: 'https://today.ucsd.edu/story/say-hello-to-tritongpt',
    date: '2024-03-19',
    category: 'article'
  },

{
    publication: 'Academic Impressions',
    title: 'Instructor Profile',
    url: 'https://www.academicimpressions.com/instructor/brett-pollak/',
    date: '2024-01-01',
    category: 'speaking'
  },

{
    publication: 'Ithaka S+R',
    title: "How Can Universities Create AI Tools for Their Communities?",
    url: "https://sr.ithaka.org/blog/how-can-universities-create-ai-tools-for-their-communities/",
    date: '2023-12-07',
    category: 'interview'
  },

{
    publication: 'Hannon Hill',
    title: 'Customer Spotlight: University of California San Diego',
    url: 'https://www.hannonhill.com/blog/2022/customer-spotlight-university-of-california-san-diego.html',
    date: '2022-10-20',
    category: 'article'
  },

{
    publication: 'UC Tech Awards',
    title: 'The 2022 Student Activity Hub (Silver UC Collaboration Award)',
    url: 'https://ucop.edu/information-technology-services/initiatives/uc-tech-awards/current-and-previous-awards/2022.html',
    date: '2022-08-16',
    category: 'award'
  },

{
    publication: 'Larry L. Sautter Awards',
    title: 'The 2020 Return to Learn Program (Golden Award)',
    url: 'https://www.ucop.edu/information-technology-services/initiatives/sautter-award-program/sautter-2020/ucsd-return-to-learn.pdf',
    date: '2020-07-15',
    category: 'award'
  },

{
    publication: 'LinkedIn',
    title: "Musings about UC San Diego's Return to Learn program; COVID testing pilot for students",
    url: 'https://www.linkedin.com/pulse/musings-uc-san-diegos-return-learn-program-covid-testing-brett-pollak',
    date: '2020-06-24',
    category: 'article'
  },

{
    publication: 'UC Tech News',
    title: 'UCSD IT Services Leading the Way with Collaborative, Flexible Work Environment',
    url: 'https://uctechnews.ucop.edu/a-team-sport-it-services-leading-the-way-with-collaborative-flexible-work-environment/',
    date: '2019-04-10',
    category: 'article'
  },

{
    publication: 'UC San Diego Today',
    title: 'IT Services Opens Tech Hub at the Hive',
    url: 'https://today.ucsd.edu/story/it-services-opens-tech-hub-at-the-hive',
    date: '2019-03-21',
    category: 'article'
  },

{
    publication: 'UC San Diego Today',
    title: "Parking on Campus? There's an App for That!",
    url: 'https://today.ucsd.edu/story/parking-on-campus-theres-an-app-for-that',
    date: '2019-03-07',
    category: 'article'
  },

{
    publication: 'LinkedIn',
    title: 'Good things ahead for UC San Diego with Student Activity Hub',
    url: 'https://www.linkedin.com/pulse/good-things-ahead-uc-san-diego-student-activity-hub-brett-pollak',
    date: '2018-09-30',
    category: 'article'
  },

{
    publication: 'EdScoop',
    title: 'UCSD aims to revolutionize student success with new data-rich platform',
    url: 'https://edscoop.com/ucsd-aims-to-revolutionize-student-success-with-new-data-rich-platform/',
    date: '2017-11-27',
    category: 'article'
  },

{
    publication: 'UC Tech News',
    title: 'UC Contracts for Cloud Services',
    url: 'https://uctechnews.ucop.edu/uc-contracts-for-cloud-services/',
    date: '2016-06-15',
    category: 'article'
  },

{
    publication: 'EDUCAUSE / ECAR',
    title: 'Mobile Apps in Higher Education: Developing an Institutional Governance Strategy',
    url: 'https://library.educause.edu/resources/2015/12/mobile-apps-in-higher-education-developing-an-institutional-governance-strategy',
    date: '2015-12-18',
    category: 'whitepaper'
  },

{
    publication: 'EDUCAUSE Review',
    title: 'Responsive Web Design in Higher Ed',
    url: 'https://er.educause.edu/articles/2015/11/responsive-web-design-in-higher-ed',
    date: '2015-11-01',
    category: 'article'
  },

{
    publication: 'EDUCAUSE / ECAR',
    title: 'Understanding Responsive Web Design in Higher Education (ECAR-MSAD Working Group)',
    url: 'https://library.educause.edu/resources/2014/9/understanding-responsive-web-design-in-higher-education',
    date: '2014-09-09',
    category: 'whitepaper'
  },

{
    publication: 'EDUCAUSE',
    title: 'Responsive Web Design',
    url: 'https://events.educause.edu/annual-conference/2013/proceedings/responsive-web-design',
    date: '2013-10-15',
    category: 'speaking'
  },

{
    publication: 'The EvoLLLution',
    title: 'Shifting to Responsive Web Design',
    url: 'https://evolllution.com/opinions/shifting-to-responsive-web-design',
    date: '2012-10-08',
    category: 'article'
  },

{
    publication: 'UC San Diego Today',
    title: "USA Today Names UC San Diego Among '5 Colleges with Great Mobile Apps'",
    url: 'https://today.ucsd.edu/story/usa_today_names_uc_san_diego_among_5_colleges_with_great_mobile_apps',
    date: '2012-08-28',
    category: 'article'
  },

{
    publication: 'Larry L. Sautter Awards',
    title: 'The 2012 Responsive Design Framework (Golden Award)',
    url: 'https://www.ucop.edu/information-technology-services/initiatives/sautter-award-program/award-winners-and-applications/2012.html',
    date: '2012-07-15',
    category: 'award'
  },

{
    publication: 'Larry L. Sautter Awards',
    title: 'The 2011 Campus Web Toolbox (Silver Award)',
    url: 'https://www.ucop.edu/information-technology-services/initiatives/sautter-award-program/award-winners-and-applications/2011.html',
    date: '2011-07-15',
    category: 'award'
  },
];
