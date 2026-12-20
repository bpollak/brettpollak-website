'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';

/**
 * A Web3Forms access key is a public client-side endpoint identifier, not a
 * secret — it ships in the bundle on every static build regardless of where it
 * comes from. The literal is kept as a fallback so the contact form cannot
 * silently break when the build environment has no override configured; set
 * NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY (wired through in .github/workflows/deploy.yml)
 * to point the form at a different Web3Forms inbox.
 */
const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || '98628ac2-b0b6-4edc-8753-59822ba57b21';

export default function ContactForm() {
  const params = useSearchParams();
  const topic = params.get('topic');
  const initialSubject =
    topic === 'speaking'
      ? 'Speaking Engagement'
      : topic === 'apps'
        ? 'App Feedback / Support'
        : '';
  return <ContactFormFields key={initialSubject} initialSubject={initialSubject} />;
}

export function ContactFormFields({ initialSubject }: { initialSubject: string }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: initialSubject,
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          from_name: 'Brett Pollak Website Contact Form'
        })
      });

      const result = await response.json();

      if (result.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
        setErrorMessage('Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('error');
      setErrorMessage('An error occurred. Please try again later.');
    }
  };

  return (
    <div id="contact-form" className="editorial-panel scroll-mt-28 p-6 sm:p-8 h-full flex flex-col">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-wash-blue border border-[#9eb7aa] flex items-center justify-center">
          <svg aria-hidden="true" className="w-6 h-6 text-signal-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-ink">Send a Message</h2>
      </div>

      {status === 'success' && (
        <div className="mb-6 p-4 bg-wash-green border border-line rounded-lg" role="alert" aria-live="polite">
          <p className="text-signal-green font-medium">Thank you for your message! I&apos;ll get back to you soon.</p>
        </div>
      )}

      {status === 'error' && (
        <div className="mb-6 p-4 bg-wash-coral border border-line rounded-lg" role="alert" aria-live="assertive">
          <p className="text-signal-coral-ink font-medium">{errorMessage}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5 flex-1 flex flex-col">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-body mb-2">
            Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-line bg-paper-strong rounded-sm focus:ring-2 focus:ring-signal-blue focus:border-transparent transition-all outline-none"
            placeholder="Your name"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-body mb-2">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-line bg-paper-strong rounded-sm focus:ring-2 focus:ring-signal-blue focus:border-transparent transition-all outline-none"
            placeholder="your.email@example.com"
          />
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm font-semibold text-body mb-2">
            Subject *
          </label>
          <select
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-line bg-paper-strong rounded-sm focus:ring-2 focus:ring-signal-blue focus:border-transparent transition-all outline-none"
          >
            <option value="">Select a topic</option>
            <option value="Speaking Engagement">Speaking Engagement</option>
            <option value="Collaboration">Collaboration Opportunity</option>
            <option value="Advisory">Advisory Inquiry</option>
            <option value="Media">Media Request</option>
            <option value="App Feedback / Support">App Feedback / Support</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="flex-1 flex flex-col">
          <label htmlFor="message" className="block text-sm font-semibold text-body mb-2">
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            className="w-full flex-1 px-4 py-3 border border-line bg-paper-strong rounded-sm focus:ring-2 focus:ring-signal-blue focus:border-transparent transition-all resize-none outline-none"
            placeholder="Tell me about your inquiry..."
          />
        </div>

        <button
          type="submit"
          disabled={status === 'loading'}
          className="w-full bg-[#17201b] text-white px-8 py-4 font-bold rounded-sm hover:bg-[#1f5a8a] transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-signal-gold"
        >
          {status === 'loading' ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </div>
  );
}
