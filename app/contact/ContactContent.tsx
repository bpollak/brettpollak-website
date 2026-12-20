import { Suspense } from 'react';
import ContactForm, { ContactFormFields } from '@/components/ContactForm';

export default function ContactContent() {
  return (
    <main className="page-shell" id="main-content" tabIndex={-1}>
      <section className="page-hero">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-24">
          <p className="rule-label mb-6">Connect</p>
          <h1 className="page-title mb-6">Connect</h1>
          <p className="page-intro mb-6">
            Get in touch about higher-education AI, speaking invitations, or the iOS apps I build.
          </p>
          <p className="max-w-3xl text-xl leading-relaxed text-body">
            Whether you&apos;re comparing notes across campuses, planning a session, or sending feedback on an app, write here.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* Contact Form Section */}
        <div className="mb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-stretch">
            {/* Contact Form */}
            <div className="flex">
              <div className="flex-1">
                {/* The fallback is the form itself (no topic preselected), so the static
                    HTML already holds its full height and nothing below it shifts
                    when the query-string-aware version takes over. */}
                <Suspense fallback={<ContactFormFields initialSubject="" />}><ContactForm /></Suspense>
              </div>
            </div>

            {/* Conversation Topics */}
            <div className="editorial-panel p-8 md:p-10 border-l-4 border-l-[#1f5a8a] flex flex-col card-3d">
              <h2 className="text-3xl font-bold text-ink mb-6">Topics</h2>

              <div className="mb-8">
                <h3 className="text-xl font-bold text-signal-blue mb-4">Areas of interest</h3>
                <p className="text-body mb-4 leading-relaxed">
                  Conversations I keep having:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <svg aria-hidden="true" className="w-5 h-5 text-signal-blue flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-body">AI implementation in higher education</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg aria-hidden="true" className="w-5 h-5 text-signal-blue flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-body">Data governance, privacy, and security</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg aria-hidden="true" className="w-5 h-5 text-signal-blue flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-body">Institutional knowledge, workflows, and support models</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg aria-hidden="true" className="w-5 h-5 text-signal-blue flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-body">Adoption, training, and organizational change</span>
                  </li>
                </ul>
              </div>

              <div className="border-t border-line pt-8">
                <h3 className="text-xl font-bold text-signal-gold-ink mb-4">Useful context</h3>
                <p className="text-body mb-4 leading-relaxed">
                  A few details help me give a faster, more useful reply:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <svg aria-hidden="true" className="w-5 h-5 text-signal-gold-ink flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-body">Speaking or panels: audience, target date, format, and topic focus</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg aria-hidden="true" className="w-5 h-5 text-signal-gold-ink flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-body">Higher-ed peers: what your campus is testing or running in production</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg aria-hidden="true" className="w-5 h-5 text-signal-gold-ink flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-body">Apps: which app you&apos;re using (Resolution Companion, Horse Racing Companion, Steel City Gameday, or Pocket Relay) and what you ran into</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg aria-hidden="true" className="w-5 h-5 text-signal-gold-ink flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-body">Press or research: publication, deadline, and angle</span>
                  </li>
                </ul>
              </div>

              {/* Online / Social */}
              <div className="border-t border-line pt-8">
                <h3 className="text-xl font-bold text-ink mb-4">Online</h3>
                <p className="text-body leading-relaxed">
                  I post updates on{" "}
                  <a href="https://www.linkedin.com/in/brettpollak/" target="_blank" rel="noopener noreferrer" className="text-signal-blue underline hover:text-signal-blue transition-colors">
                    LinkedIn
                  </a>.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Current Role */}
        <div className="editorial-panel editorial-dark p-8 md:p-12">
          <h2 className="text-3xl font-bold mb-6">Current Role</h2>
          <p className="text-2xl font-semibold mb-3 text-signal-gold-lift">
            Executive Director, IT Services
          </p>
          <p className="text-xl text-on-dark">
            University of California San Diego
          </p>
        </div>
      </div>
    </main>
  );
}
