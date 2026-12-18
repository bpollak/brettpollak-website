import { tritonAiMetrics } from './tritonAiMetrics';

export const caseStudies = [
  {
    id: 'responsive-web', category: 'Campus services', period: '2012', tone: 'blue',
    title: 'Campus websites that work across devices',
    summary: 'Shared templates brought responsive design to the campus website, departmental sites, and web applications.',
    problem: 'Campus information needed to work on phones and tablets as well as desktop computers.',
    role: 'I directed the Campus Web Office and wrote about our rollout in 2012.',
    work: 'Our team built responsive CMS templates and adapted shared application layouts so campus units could use the same approach.',
    result: 'By October 2012, the approach was in use on more than 30 academic and administrative websites, following the campus homepage launch that January.',
    lesson: 'As I noted in that account, building templates for responsive design from the start was easier than retrofitting them later.',
    sources: [{ title: 'Shifting to Responsive Web Design', publisher: 'The EvoLLLution · October 8, 2012', url: 'https://evolllution.com/opinions/shifting-to-responsive-web-design' }],
  },
  {
    id: 'student-activity-hub', category: 'Data & analytics', period: '2019–2022', tone: 'gold',
    title: 'A shared foundation for student analytics',
    summary: 'The Student Activity Hub brought student data together for reporting, with a later collaboration supporting advising at UC Merced.',
    problem: 'Understanding enrollment, progression, and student needs required data from multiple systems.',
    role: 'I served in project governance and as the escalation contact for the Student Activity Hub, as documented in the project archive.',
    work: 'The team created a central repository of student data for analysis in Cognos and Tableau. UC Merced and UC San Diego later collaborated on advising support.',
    result: 'The hub launched on January 21, 2019, according to the project archive. The two-campus collaboration received the Silver UC Collaboration Award in 2022.',
    lesson: 'The design shows how shared student data can support a specific task: identifying students who may need advising.',
    sources: [
      { title: 'Student Activity Hub project archive', publisher: 'UC San Diego', url: 'https://esr.ucsd.edu/projects/activity-hubs/student/index.html' },
      { title: '2022 UC Tech Awards winners: Celebrating collaboration, innovation and more', publisher: 'UC Tech News · August 2022', url: 'https://uctechnews.ucop.edu/2022-uc-tech-awards-winners-celebrating-collaboration-innovation-and-more%EF%BF%BC/' },
    ],
  },
  {
    id: 'tritongpt', category: 'Institutional AI', period: '2023–2026', tone: 'green',
    title: 'From an AI pilot to a shared campus platform',
    summary: 'TritonAI grew from an early chatbot pilot into a governed campus platform serving 73,000+ eligible users and peer universities.',
    problem: 'Staff, faculty, and students needed secure AI tools grounded in university policies and data, without leaking sensitive information or multiplying vendor silos.',
    role: 'I serve as service owner for TritonAI within IT Services, working alongside Operational Strategic Initiatives, SDSC, and campus partners.',
    work: 'Our teams built TritonGPT on UC-hosted infrastructure at the San Diego Supercomputer Center, connected campus applications through the Gateway, introduced the Harness desktop pilot, and shipped supervised workflows including contract review and transcript matching.',
    result: `TritonGPT opened to employees in spring 2024 and students in June 2025. In ${tritonAiMetrics.gateway.period}, the Gateway processed ${tritonAiMetrics.gateway.tokensBillions} billion tokens and logged ${tritonAiMetrics.gateway.requestsMillions} million requests. Self-hosted and internal routes accounted for ${tritonAiMetrics.gateway.selfHostedAndInternalPercent}% of tokens. The platform won a 2025 CIO 100 Award and now supports peer campuses including UC Berkeley (BearGPT), UC Merced (SCOUT), UC ANR, and Fairleigh Dickinson University (FredGPT).`,
    lesson: 'Shared infrastructure and curated campus context matter more than any single model. Models keep changing; governance, named service owners, and workflow integration are what make an AI program last.',
    sources: [
      { title: 'Gateway usage and measurement notes', publisher: 'UC San Diego TritonAI', url: tritonAiMetrics.gateway.source },
      { title: 'TritonGPT is Here and Ready to Help', publisher: 'UC San Diego Magazine · November 21, 2025', url: 'https://today.ucsd.edu/story/tritongpt-is-here-and-ready-to-help' },
      { title: 'Ushering in a New Era of AI-Driven Data Insights at UC San Diego', publisher: 'EDUCAUSE Review · February 20, 2025', url: 'https://er.educause.edu/articles/2025/2/ushering-in-a-new-era-of-ai-driven-data-insights-at-uc-san-diego' },
      { title: 'How poor data foundations can undermine AI success', publisher: 'CIO.com · April 17, 2026', url: 'https://www.cio.com/article/4158048/how-poor-data-foundations-can-undermine-ai-success.html' },
    ],
  },
];
