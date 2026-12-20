/**
 * A GA4 measurement ID is public by design. Declared once here so the tag URL
 * and the config call cannot drift apart; override with
 * NEXT_PUBLIC_GA_MEASUREMENT_ID to point at a different property.
 *
 * Rendered as plain <script> tags (NOT next/script) on purpose: this site is
 * a static export, and next/script's afterInteractive strategy injects at
 * hydration — the gtag library ended up as a <link rel="preload"> with no
 * executing script and GA silently collected nothing (Jan–Sep 2026 outage,
 * diagnosed 2026-09-15). Plain synchronous script tags land in the static
 * HTML and always execute.
 *
 * The ID is the web data stream's measurement ID (GA4 Admin > Data streams >
 * "Brett Pollak Personal Site"). Until 2026-12-20 this file fell back to
 * 'G-380433232', which is the GA *account* number with a G- prefix, not a
 * stream: Google served a tag for it and the page sent hits, but they were
 * discarded, so nothing was recorded. A leftover override carrying that value
 * is ignored so it cannot bring the outage back.
 */
const GA_ACCOUNT_NUMBER_MISTAKEN_FOR_ID = 'G-380433232';
const configuredId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const GA_MEASUREMENT_ID =
  configuredId && configuredId !== GA_ACCOUNT_NUMBER_MISTAKEN_FOR_ID ? configuredId : 'G-DE5VR4525D';

export default function GoogleAnalytics() {
  return (
    <>
      <script
        async
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `,
        }}
      />
    </>
  );
}
