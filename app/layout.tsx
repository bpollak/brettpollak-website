import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import WebMCPProvider from "@/components/WebMCPProvider";

const siteUrl = "https://brettcpollak.com";
const siteDescription =
  "Notes from Brett Pollak's work in higher education technology at UC San Diego, including infrastructure, digital services, TritonAI, agent workflows, and AI governance.";
const siteImage = `${siteUrl}/brett-pollak-headshot-sit-center.png`;
// 1200x630 share card (scripts/generate-og-card.mjs) — link previews crop
// portrait images, so the Person schema keeps the headshot while OG/Twitter
// use the landscape card.
const siteCardImage = `${siteUrl}/brett-pollak-og-card.png`;

// Public profiles that corroborate the Person entity for knowledge-graph
// reconciliation. Only verified profiles belong here.
const sameAsProfiles = [
  "https://www.linkedin.com/in/brettpollak/",
  "https://github.com/bpollak",
  "https://members.educause.edu/brett-pollak",
  "https://asugsvsummit.com/speakers/brett-pollak",
  "https://www.slideshare.net/bpollak",
];

const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      "url": `${siteUrl}/`,
      "name": "Brett Pollak",
      "alternateName": "Brett C. Pollak",
      "description": siteDescription,
      "inLanguage": "en-US",
      "publisher": {
        "@id": `${siteUrl}/#person`
      },
      "about": [
        { "@id": `${siteUrl}/#person` },
        { "@id": `${siteUrl}/#tritonai` }
      ],
      "hasPart": [
        {
          "@type": "WebPage",
          "@id": `${siteUrl}/tritongpt#webpage`,
          "url": `${siteUrl}/tritongpt`,
          "name": "TritonAI",
          "description": "UC San Diego’s TritonAI program includes the Harness desktop pilot, the Gateway for approved model access, TritonGPT, embedded assistants and campus training."
        },
        {
          "@type": "WebPage",
          "@id": `${siteUrl}/speaking#webpage`,
          "url": `${siteUrl}/speaking`,
          "name": "Speaking",
          "description": "Keynotes, panels, and conference sessions on AI in higher education, institutional AI governance, and agentic workflows."
        },
        {
          "@type": "WebPage",
          "@id": `${siteUrl}/media#webpage`,
          "url": `${siteUrl}/media`,
          "name": "Media and Appearances",
          "description": "Published articles, interviews, awards, whitepapers, and external coverage."
        },
        {
          "@type": "WebPage",
          "@id": `${siteUrl}/ai-agent-architecture#webpage`,
          "url": `${siteUrl}/ai-agent-architecture`,
          "name": "AI Agent Architecture",
          "description": "A practical personal AI architecture using memory, automation, model routing, and institutional context."
        },
        {
          "@type": "WebPage",
          "@id": `${siteUrl}/products#webpage`,
          "url": `${siteUrl}/products`,
          "name": "Projects",
          "description": "AI-enabled tools and experiments built by Brett Pollak."
        },
        {
          "@type": "WebPage",
          "@id": `${siteUrl}/work#webpage`,
          "url": `${siteUrl}/work`,
          "name": "Selected work",
          "description": "Historical examples of campus web services, institutional data, and TritonGPT, with public sources and team attribution."
        }
      ],
      "sameAs": sameAsProfiles
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      "name": "Brett Pollak",
      "url": `${siteUrl}/`,
      "image": siteImage,
      "description": "Executive Director at UC San Diego working across infrastructure, digital services, institutional AI, and AI governance.",
      "jobTitle": "Executive Director, IT Services",
      "worksFor": {
        "@type": "EducationalOrganization",
        "name": "University of California San Diego",
        "url": "https://ucsd.edu/"
      },
      "sameAs": sameAsProfiles,
      "knowsAbout": [
        "AI in higher education",
        "Institutional AI",
        "TritonAI",
        "TritonGPT",
        "Agentic AI workflows",
        "AI governance",
        "Data governance",
        "Higher education technology",
        "Digital transformation",
        "Cloud and web services"
      ]
    },
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#tritonai`,
      "name": "TritonAI",
      "alternateName": "TritonAI Program at UC San Diego",
      "url": `${siteUrl}/tritongpt`,
      "description":
        "UC San Diego’s TritonAI program includes the Harness desktop pilot, the Gateway for approved model access, TritonGPT, embedded assistants and campus training.",
      "parentOrganization": {
        "@type": "EducationalOrganization",
        "name": "University of California San Diego",
        "url": "https://ucsd.edu/"
      }
    }
  ]
};

// Self-hosted (2026-12-05): both families ship as single variable woff2 files in app/fonts.
// next/font/google fetched them from Google at BUILD time, and that request failed
// intermittently inside GitHub Actions (TypeError: Cannot read properties of null
// reading '1' in @next/font/dist/google/loader.js), failing the CI build while the
// identical commit deployed fine. Local files remove the network from the build.
const interfaceFont = localFont({
  src: "./fonts/ibm-plex-sans.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-interface",
  display: "swap",
});

const displayFont = localFont({
  src: "./fonts/newsreader.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: '/',
    types: {
      'application/rss+xml': [
        { url: '/media/feed.xml', title: 'Media & Appearances — Brett Pollak' },
        { url: '/ai-digest/feed.xml', title: 'AI Digest — Brett Pollak' },
        { url: '/ucsd-ai-news/feed.xml', title: 'UC San Diego AI Weekly Update' },
      ],
    },
  },
  // Pages that set a bare string title get the brand suffix appended for them.
  // A page needing full control (already branded, or deliberately unbranded)
  // can still set `title: { absolute: '…' }`.
  title: {
    default: "Brett Pollak | AI in Higher Education",
    template: "%s | Brett Pollak",
  },
  description: siteDescription,
  applicationName: "Brett Pollak",
  creator: "Brett Pollak",
  publisher: "Brett Pollak",
  category: "Technology",
  keywords: [
    "Brett Pollak",
    "AI in Higher Education",
    "AI keynote speaker",
    "AI speaker higher education",
    "TritonAI",
    "TritonGPT",
    "agentic AI workflows",
    "institutional AI",
    "vertical AI",
    "AI governance",
    "AI digital transformation",
    "higher education technology",
    "UC San Diego AI",
    "AI infrastructure",
    "citizen developer AI",
    "AI interviews",
    "technology leadership",
  ],
  authors: [{ name: "Brett Pollak" }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/favicon.png',
  },
  openGraph: {
    title: "Brett Pollak | AI in Higher Education",
    description: siteDescription,
    url: siteUrl,
    siteName: "Brett Pollak",
    type: "profile",
    locale: "en_US",
    images: [
      {
        url: siteCardImage,
        width: 1200,
        height: 630,
        alt: "Brett Pollak, technology executive focused on AI in higher education",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Brett Pollak | AI in Higher Education",
    description: siteDescription,
    images: [siteCardImage],
  },
  other: {
    "llms.txt": `${siteUrl}/llms.txt`,
    "ai-content-policy": "Public pages may be indexed, summarized, cited, and used for answer grounding when attribution includes the source URL.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${interfaceFont.variable} ${displayFont.variable} antialiased`}>
        <GoogleAnalytics />
        <WebMCPProvider />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }}
        />
        <Header />
        {children}
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
