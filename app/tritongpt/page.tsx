import TritonGPTContent from './TritonGPTContent';
import type { Metadata } from "next";

const title = 'TritonAI Harness and Gateway at UC San Diego';
const description = 'Watch the TritonAI Harness turn survey responses and meeting notes into a brief. See how UC San Diego apps use the Gateway to reach approved AI models.';
const url = 'https://brettcpollak.com/tritongpt';

const images = [{
  url: '/tritonai-harness-gateway.png',
  width: 1200,
  height: 630,
  alt: 'TritonAI Harness and Gateway at UC San Diego with a preview of a workshop brief based on 42 survey responses',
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
