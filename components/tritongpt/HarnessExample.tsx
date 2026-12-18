import Image from 'next/image';

// The prompt is a fresh capture in an isolated 0.4.3 project. The workbook
// image is the Excel example (v20ExcelDash) from the public Harness course.
const dashboard = '/tritonai/workshop-dashboard.jpg';

export default function HarnessExample() {
  return (
    <figure className="min-w-0" aria-label="From a workshop survey to an Excel dashboard">
      <a href={dashboard} className="group block rounded-2xl" aria-label="Enlarge the Excel dashboard">
        <div className="relative isolate aspect-[1.26] overflow-hidden rounded-2xl bg-[#102f4b] shadow-[0_15px_40px_-24px_#0a365c99]">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 630 500" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="sea" x2="1" y2="0.6">
                <stop stopColor="#0e2944" />
                <stop offset="1" stopColor="#14688d" />
              </linearGradient>
            </defs>
            <rect width="630" height="500" fill="url(#sea)" />
            {Array.from({length: 22}, (_,i) => (
              <path key={i} d={`M-10 ${300+i*12} C180 ${260+i*10} 420 ${230+i*14} 650 ${-40+i*13}`} stroke="#95e3eb" strokeOpacity=".32"/>
            ))}
          </svg>
          <div className="absolute top-[6%] left-[5%] w-[84%] overflow-hidden rounded-[9px] shadow-lg">
            <Image src="/tritonai/harness-0.4.3-prompt.png" alt="In Harness 0.4.3, a draft request reads “Turn workshop-feedback.csv into an Excel dashboard.”" width={1250} height={620} preload />
          </div>
          <Image src={dashboard} alt="The training workbook shows the average scores for pace, content and room, alongside a breakdown of all 42 responses." width={2400} height={1253} preload
            className="absolute right-[5%] bottom-[6%] w-[85%] rounded-[7px] shadow-[0_14px_36px_#031c37aa] transition-transform group-hover:-translate-y-1 motion-reduce:transform-none" />
        </div>
        <span className="mt-4 flex items-center justify-between gap-2 text-sm text-body">
          <span className="flex items-center gap-2 font-medium"><Image width={22} height={22} src="/tritonai/harness-icon.png" alt="" />Harness 0.4.3</span>
          <span className="font-semibold text-signal-blue group-hover:underline">View dashboard ↗</span>
        </span>
      </a>
    </figure>
  );
}
