// Keep each measurement window with its own source. A Harness request can
// generate several Gateway calls, and installations are not unique people.
export const tritonAiMetrics = {
  gateway: {
    source: 'https://tritonai.ucsd.edu/developer-apis/index.html#gateway-usage',
    period: 'January–November 2026',
    tokensBillions: 751.5,
    requestsMillions: 173.2,
    selfHostedAndInternalPercent: 88.6,
  },
  harness: {
    source: 'https://tritonai.ucsd.edu/developer-apis/harness.html#harness-usage',
    period: 'Dec 1–15, 2026',
    activeInstallations: 402,
    requests: 21125,
  },
};
