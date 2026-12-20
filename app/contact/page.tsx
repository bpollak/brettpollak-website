import ContactContent from './ContactContent';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Connect",
  description: "Contact Brett Pollak about AI and digital services in higher education, speaking invitations, or feedback on the iOS apps he builds.",
  alternates: {
    canonical: "https://brettcpollak.com/contact",
  },
  openGraph: {
    title: "Connect with Brett Pollak",
    description: "Contact Brett Pollak about AI and digital services in higher education, speaking invitations, or feedback on the iOS apps he builds.",
    url: "https://brettcpollak.com/contact",
    siteName: "Brett Pollak",
    images: [
      {
        url: "/brett-pollak-og-card.png",
        width: 1200,
        height: 630,
        alt: "Brett Pollak",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Connect with Brett Pollak",
    description: "Contact Brett Pollak about AI and digital services in higher education, speaking invitations, or feedback on the iOS apps he builds.",
    images: ["/brett-pollak-og-card.png"],
  },
};

export default function Contact() {
  return <ContactContent />;
}
