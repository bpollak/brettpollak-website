import TritonGPTContent from './TritonGPTContent';
import type { Metadata } from "next";

const title = 'TritonAI Harness and Gateway at UC San Diego';
const description = 'How UC San Diego teams use the TritonAI Harness on their computers and the Gateway in applications, with a practice exercise, usage figures and setup guidance.';
const url = 'https://brettcpollak.com/tritongpt';

const images = [{
  url: '/tritonai-harness-gateway.png',
  width: 1200,
  height: 630,
  alt: 'TritonAI Harness and Gateway at UC San Diego with a sample workshop spreadsheet exercise',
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
