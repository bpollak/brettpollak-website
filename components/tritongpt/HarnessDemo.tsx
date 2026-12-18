'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './HarnessDemo.module.css';

// A scripted walkthrough based on the fictional Harness Essentials files.
const source = 'https://tritonai.ucsd.edu/training/harness/practice-kit/';
const steps = ['Files', 'Analysis', 'Brief'];
const comments = [
  ['More hands-on time', 14],
  ['Room was cold', 10],
  ['Too fast in part 2', 6],
] as const;

const icons = {
  play: 'M6 4v16l13-8Z',
  pause: 'M6 4h4v16H6zM14 4h4v16h-4z',
  check: 'm5 12 4.5 4.5L19 7',
  sheet: 'M3 4h18v16H3zM3 9h18M3 14h18M10 9v11',
  file: 'M5 3h10l4 4v14H5zM9 11h6m-6 4h6',
  expand: 'M14 4h6v6m0-6-7 7m-3 9H4v-6m0 6 7-7',
  close: 'M6 6l12 12M6 18 18 6',
};

function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill={name === 'play' || name === 'pause' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={icons[name]} />
    </svg>
  );
}

function Brief({ expanded = false }: { expanded?: boolean }) {
  return (
    <article className={styles.report}>
      <div className={styles.cover}>
        <svg viewBox="0 0 170 90" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">
          <circle cx="115" cy="46" r="28" fill="#ffca60" />
          {Array.from({ length: 11 }, (_, i) => (
            <path key={i} d="M0 82 Q45 28 93 50 T190 30 V110 H0" transform={'translate(0 ' + i * 4 + ')'} fill="#103754" stroke="#6dc3d6" strokeWidth=".9"/>
          ))}
        </svg>
        <span>Fall series · Session 1</span>
        <h3>Workshop brief</h3>
      </div>
      <div className={styles.content}>
        <h4>Top comments <span>42 responses</span></h4>
        <ul className={styles.chart}>
          {comments.map(([label, count]) => (
            <li key={label}>
              {label}<span aria-hidden="true"><i style={{ width: (count / comments[0][1]) * 100 + '%' }} /></span><b>{count}</b>
            </li>
          ))}
        </ul>
        <h4>Next session</h4>
        <p>Add 15 minutes of hands-on practice and move the exercise from part 2 to part 3.</p>
        {expanded && (
          <>
            <h4>Follow-up</h4>
            <p>Priya will update the slides. Sam will ask facilities about the room temperature. Alex will send the registration link.</p>
            <h4>Still open</h4>
            <p>The team hasn’t decided whether to book a larger room or send slides in advance.</p>
            <h4>Check the sample files</h4>
            <div className={styles.links}>
              <a href={source + 'workshop-feedback.csv'}>Survey responses (CSV) ↓</a>
              <a href={source + 'meeting-notes.md'}>Meeting notes (MD) ↗</a>
            </div>
          </>
        )}
      </div>
    </article>
  );
}

function Files({ analyzing }: { analyzing: boolean }) {
  return (
    <div className={styles.files}>
      <section>
        <h4><Icon name="sheet" />workshop-feedback.csv</h4>
        {analyzing ? (
          <p><strong>14 of 42</strong> people asked for more hands-on time. That was the most common request.</p>
        ) : (
          <table>
            <thead><tr><th>ID</th><th>Comment</th></tr></thead>
            <tbody>
              {['More hands-on time', 'More hands-on time', 'Room was cold', 'Share slides early'].map((text, i) => (
                <tr key={i}><td>{i + 1}</td><td>{text}</td></tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
      <section>
        <h4><Icon name="file" />meeting-notes.md</h4>
        {analyzing
          ? <p>The team agreed to add <strong>15 minutes of practice.</strong> A larger room is still under discussion.</p>
          : <p>“Move the part 2 exercise to part 3 for the next session. Add 15 minutes of hands-on time.”</p>}
      </section>
    </div>
  );
}

export default function HarnessDemo() {
  const [step, setStep] = useState(2);
  const [playing, setPlaying] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setStep(step + 1);
      if (step === 1) setPlaying(false);
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [playing, step]);

  return (
    <figure className={styles.demo} aria-label="TritonAI Harness interactive demo">
      <figcaption className={styles.title}>
        <span className={styles.dots} aria-hidden="true"><i /><i /><i /></span>
        TritonAI Harness <span>Interactive demo</span>
      </figcaption>
      <div className={styles.workspace}>
        <div className={styles.thread}>
          <p className={styles.request}>Use the survey and meeting notes to draft a brief for our next workshop.</p>
          <div className={styles.reply} aria-live="polite" aria-atomic="true">
            <strong>Harness</strong>
            {step === 0 && <p>I’ll compare the two files.</p>}
            {step === 1 && <p>The team’s plan matches the top request.</p>}
            {step === 2 && (
              <>
                <p><Icon name="check" />Read 42 survey responses</p>
                <p><Icon name="check" />Checked meeting notes</p>
                <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
                  Open brief <Icon name="expand" />
                </button>
              </>
            )}
          </div>
        </div>
        <div className={styles.preview} key={step}>
          {step === 2 ? <Brief /> : <Files analyzing={step === 1} />}
        </div>
      </div>
      <div className={styles.controls} data-playing={playing}>
        <button type="button" className={styles.play} onClick={() => {
          if (step === 2) setStep(0);
          setPlaying(!playing);
        }}>
          <Icon name={playing ? 'pause' : 'play'} />
          {playing ? 'Pause' : step === 2 ? 'Play demo' : 'Play'}
        </button>
        <div role="group" aria-label="Demo steps">
          {steps.map((label, i) => (
            <button type="button" key={label} aria-pressed={step === i} onClick={() => {
              setPlaying(false);
              setStep(i);
            }}>
              <span aria-hidden="true">{i + 1}</span>{label}
            </button>
          ))}
        </div>
      </div>
      <dialog ref={dialog} className={styles.modal} aria-label="Workshop brief" onClick={event => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}>
        <button type="button" aria-label="Close brief" onClick={() => dialog.current?.close()}><Icon name="close" /></button>
        <Brief expanded />
      </dialog>
    </figure>
  );
}
