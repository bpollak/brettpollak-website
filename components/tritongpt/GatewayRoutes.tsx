import Image from 'next/image';

export default function GatewayRoutes() {
  return (
    <figure className="rounded-2xl bg-[#0c2b44] px-4 py-8 text-white sm:px-10 sm:py-10">
      <figcaption className="sr-only">Harness and campus apps reach UC-hosted models or approved cloud models through the TritonAI Gateway.</figcaption>
      <div aria-hidden="true" className="text-center text-sm font-semibold sm:text-base">
        <div className="grid grid-cols-2 gap-3 sm:gap-6">
          <div className="flex flex-col items-center justify-center gap-2 rounded-lg bg-white/10 py-4 sm:flex-row">
            <Image src="/tritonai/harness-icon.png" width={32} height={32} className="rounded-lg ring-1 ring-white/30" alt="" />Harness
          </div>
          <div className="flex flex-col items-center justify-center gap-2 rounded-lg bg-white/10 py-4 sm:flex-row">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#a8def0" strokeWidth="1.8">
              <rect x="3" y="5" width="26" height="22" rx="3"/><path d="M3 12h26M7 8.5h2m2 0h2m-5 9h16m-16 5h10"/>
            </svg>Campus apps
          </div>
        </div>
        <Connection />
        <div className="mx-auto w-fit rounded-full bg-[#ffce67] px-6 py-3 text-base text-[#102d47] shadow-[0_0_48px_#ffcb502b] sm:px-10 sm:text-xl">TritonAI Gateway</div>
        <Connection reverse />
        <div className="grid grid-cols-2 gap-3 sm:gap-6">
          <div className="rounded-lg border border-[#87d8d0]/50 bg-[#164553] px-2 py-4">
            <svg className="mx-auto mb-2" width="32" height="32" viewBox="0 0 32 32" stroke="#97e8d9" strokeWidth="1.8" fill="none">
              <rect x="3" y="4" width="26" height="10" rx="2"/><rect x="3" y="18" width="26" height="10" rx="2"/><path d="M7 9h2m2 0h2M7 23h2m2 0h2"/>
            </svg>UC-hosted models
          </div>
          <div className="rounded-lg border border-[#9bd6ff]/50 bg-[#133e60] px-2 py-4">
            <svg className="mx-auto mb-2" width="32" height="32" viewBox="0 0 32 32" stroke="#a6ddff" strokeWidth="1.8" fill="none">
              <path d="M9 25a7 7 0 0 1-1-14 9 9 0 0 1 17 2 6 6 0 0 1-1 12Z"/>
            </svg>Approved cloud models
          </div>
        </div>
      </div>
    </figure>
  );
}

function Connection({ reverse = false }: { reverse?: boolean }) {
  return (
    <svg viewBox="0 0 500 54" preserveAspectRatio="none" className={`h-12 w-full ${reverse ? 'rotate-180' : ''}`} fill="none">
      <path d="M120 0V7Q120 27 143 27H227Q250 27 250 48V54M380 0V7Q380 27 357 27H273Q250 27 250 48" stroke="#8ebccd" strokeWidth="1.6"/>
      <path d={reverse ? 'M162 23l-6 4 6 4m176-8 6 4-6 4' : 'M156 23l6 4-6 4m188-8-6 4 6 4'} stroke="#ffc956" strokeWidth="2.4"/>
    </svg>
  );
}
