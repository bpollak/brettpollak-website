'use client';

import { useState } from 'react';

// Room column from the fictional UC San Diego Harness Essentials practice kit.
// https://tritonai.ucsd.edu/training/harness/practice-kit/workshop-feedback.csv
const ratings = [
  3, 2, 2, 4, null, 2, 4, 3, 2, 3, 2, 4, 4, 3,
  3, 3, null, 3, 2, 4, 3, 3, 3, 3, 3, 4, 3, 3,
  null, 4, 3, 2, 3, 3, 2, 4, 4, null, 2, 2, 2, 4,
];
const total = ratings.reduce<number>((sum, rating) => sum + (rating ?? 0), 0);
const answered = ratings.filter(rating => rating !== null).length;

export default function WorkshopExample() {
  const [countZeros, setCountZeros] = useState(false);
  const divisor = countZeros ? ratings.length : answered;

  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-paper-strong shadow-[0_12px_36px_-20px_#142b3844]">
      <figcaption className="flex flex-wrap items-center justify-between gap-2 bg-[#142b38] px-5 py-4 text-white sm:px-7">
        <span className="flex items-center gap-2 font-medium">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="2" y="3" width="16" height="14" rx="2" />
            <path d="M2 8h16M2 12.5h16M8 8v9" />
          </svg>
          Harness practice kit
        </span>
        <span className="text-sm text-on-dark">Sample data</span>
      </figcaption>
      <div className="p-5 sm:p-7">
        <h2 className="text-[1.75rem] leading-tight tracking-tight text-ink sm:text-[2rem]">How did people rate the room?</h2>
        <p className="mt-2 text-[15px] leading-6 text-body">
          Of {ratings.length} workshop participants, {ratings.length - answered} skipped this question. See how treating blanks as zeros changes the average.
        </p>
        <div aria-hidden="true" className="my-5 grid grid-cols-7 gap-1 sm:grid-cols-[repeat(14,1fr)]">
          {ratings.map((rating, index) => (
            <span key={index} className={`rounded-sm py-1 text-center font-mono text-sm ${rating === null
              ? 'bg-[#ffe7b8] font-semibold text-signal-gold-ink'
              : 'bg-wash-blue text-signal-blue'}`}>
              {rating ?? (countZeros ? '0' : '–')}
            </span>
          ))}
        </div>
        <div role="group" aria-label="How to handle blank ratings" className="flex rounded-lg border border-line bg-paper p-1">
          {['Skip blanks', 'Count as zero'].map((choice, i) => (
            <button type="button" key={choice} aria-pressed={countZeros === (i === 1)}
              onClick={() => setCountZeros(i === 1)}
              className="min-h-11 flex-1 rounded-md px-1 text-sm font-semibold text-body transition-colors hover:text-signal-blue aria-pressed:bg-signal-blue aria-pressed:text-white">
              {choice}
            </button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true" className="mt-5 flex items-center gap-5">
          <p className="font-[family-name:var(--font-display)] text-5xl leading-none tracking-tight text-ink">
            <span className="sr-only">Average rating </span>{(total / divisor).toFixed(2)}
          </p>
          <p className="text-sm leading-5 text-body">
            <strong className="block text-ink">{total} points ÷ {divisor} responses</strong>
            {countZeros ? 'This lowers the score by adding ratings nobody gave.' : 'Only the people who rated the room count.'}
          </p>
        </div>
      </div>
    </figure>
  );
}
