import TritonGPTContent from './TritonGPTContent';
import type { Metadata } from "next";

const title = 'TritonAI Harness and Gateway at UC San Diego';
const description = 'Explore the plugins and skills that connect TritonAI Harness to campus work, and see how UC San Diego apps reach approved AI models through the Gateway.';
const url = 'https://brettcpollak.com/tritongpt';

const images = [{
  url: '/tritonai-harness-gateway.png',
  width: 1200,
  height: 630,
  alt: 'TritonAI Harness connects to eight plugins, including Microsoft 365, Google Workspace, GitHub and Jira.',
}];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images },
  twitter: { card: 'summary_large_image', title, description, images },
};

export default function TritonGPT() {
  return <TritonGPTContent />;
}
