'use client';

import Image from 'next/image';
import { useState } from 'react';
import styles from './HarnessEcosystem.module.css';

type Example = {
  name: string;
  title: string;
  task: string;
} & ({ logo: string } | { path: string });

// Public examples and plugin marks from UC San Diego's Harness page.
// https://tritonai.ucsd.edu/developer-apis/harness.html#integrations-heading
// Additional marks come from Lucidchart, Devicon (Jira) and Harness v0.4.3.
const plugins: Example[] = [
  {
    name: 'Microsoft 365', logo: 'microsoft-365.svg',
    title: 'Prepare for tomorrow’s meeting',
    task: 'The Harness finds the meeting in Outlook, reads related email and drafts an agenda with links to the original messages.',
  },
  {
    name: 'GitHub', logo: 'github.svg',
    title: 'Review a proposed change',
    task: 'The Harness reads a pull request and uses the code review skill to flag bugs and suggest tests before you merge.',
  },
  {
    name: 'Google Workspace', logo: 'google-workspace.svg',
    title: 'Help a new colleague get started',
    task: 'The Harness turns onboarding files in Drive into a first-week checklist. The accessibility skill checks the headings and links.',
  },
  {
    name: 'Jira', logo: 'jira.svg',
    title: 'Find project blockers',
    task: 'The Harness reads Jira issues and comments, lists blockers and links each one to its ticket so you can check the details.',
  },
  {
    name: 'Kuali Build', logo: 'kuali.webp',
    title: 'Trace an approval process',
    task: 'The Harness inspects a Kuali form and its workflow, then explains which fields determine who reviews a request.',
  },
  {
    name: 'n8n', logo: 'n8n.svg',
    title: 'Understand an automation',
    task: 'The Harness explains how a workshop registration moves from a form to a table without running the workflow.',
  },
  {
    name: 'UCSD Assistant', logo: 'assistant.png',
    title: 'Find campus guidance',
    task: 'The Harness looks up public campus guidance and drafts an answer with links to the sources so you can verify it.',
  },
  {
    name: 'Lucid', logo: 'lucid.png',
    title: 'Find a process diagram',
    task: 'The Harness searches Lucidchart and Lucidspark for diagrams and planning boards to bring to a project review.',
  },
];

// https://tritonai.ucsd.edu/skills/index.html
const skills: Example[] = [
  {
    name: 'Accessibility', path: 'M12 7a2.25 2.25 0 1 0 0-4.5A2.25 2.25 0 0 0 12 7ZM3 8l9 2 9-2m-9 2v5m-5 6 5-6 5 6',
    title: 'Make a guide easier to navigate',
    task: 'The Harness checks a draft for missing headings, unclear links and images without descriptions, then suggests fixes.',
  },
  {
    name: 'Code review', path: 'm7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
    title: 'Catch a problem before release',
    task: 'The Harness follows a review checklist, looks for defects in changed code and flags missing tests for the developer.',
  },
  {
    name: 'Data classification', path: 'M12 2 4 5v6c0 5 3 8 8 11 5-3 8-6 8-11V5L12 2Zm-4 9 3 3 5-5',
    title: 'Check how to handle a dataset',
    task: 'The Harness suggests a UC data protection level and lists questions to resolve with a data steward.',
  },
  {
    name: 'UCSD branding', path: 'M3 4h18v16H3Zm0 5h18M7 13h4m-4 3h8',
    title: 'Build a campus web page',
    task: 'The Harness applies UC San Diego’s design standards to a page and checks that the campus header, navigation and footer stay intact.',
  },
  {
    name: 'Project notes', path: 'M5 3h14v18H5Zm4 5h6m-6 4h6m-6 4h4',
    title: 'Pick up where a project left off',
    task: 'The Harness pulls earlier decisions and open questions from saved project notes to help you prepare for your next work session.',
  },
  {
    name: 'Website editing', path: 'M13 5H4v15h15v-9m-9 3 1-4 8-8 3 3-8 8-4 1Z',
    title: 'Update a department website',
    task: 'The Harness uses campus instructions to guide you through a change in Cascade and explain how to preview it.',
  },
];

const groups = [
  { label: 'Plugins', examples: plugins, link: 'Plugin setup', href: 'https://tritonai.ucsd.edu/developer-apis/harness.html#integrations-heading' },
  { label: 'Skills', examples: skills, link: 'Skills Library', href: 'https://tritonai.ucsd.edu/skills/index.html' },
];

export default function HarnessEcosystem() {
  const [group, setGroup] = useState(0);
  const [selected, setSelected] = useState(0);
  const { label, examples, link, href } = groups[group];
  const current = examples[selected];

  return (
    <figure className={styles.panel} aria-label="Explore the TritonAI Harness">
      <div className={styles.top}>
        <div className={styles.tabs} role="group" aria-label="Harness capabilities">
          {groups.map(({ label }, i) => (
            <button key={label} type="button" aria-pressed={group === i} onClick={() => {
              if (i !== group) {
                setGroup(i);
                setSelected(0);
              }
            }}>{label}</button>
          ))}
        </div>
        <a href={href}>{link} ↗</a>
      </div>
      <div className={styles.map} role="group" aria-label={label + ' with examples'}>
        <svg className={styles.lines} viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" aria-hidden="true">
          {examples.map(({ name }, i) => {
            const y = (Math.floor(i / 2) + .5) * 200 / examples.length;
            return <path key={name} transform={i % 2 ? 'translate(100) scale(-1 1)' : undefined}
              d={`M32 ${y} C45 ${y} 39 50 50 50`} vectorEffect="non-scaling-stroke"
              stroke={i === selected ? '#ffcf72' : '#8ac0d2'} strokeWidth={i === selected ? 2.5 : 1.3} opacity={i === selected ? 1 : .6} />;
          })}
        </svg>
        <div className={styles.hub} aria-hidden="true">
          <Image width={80} height={80} alt="" src="/tritonai/ecosystem/center.png" preload />
          <span>Harness</span>
        </div>
        {examples.map((example, i) => (
          <button type="button" key={example.name} className={styles.node} aria-pressed={selected === i} onClick={() => setSelected(i)}>
            <span className={styles.mark}>
              {'logo' in example ? (
                <Image width={28} height={28} alt="" src={'/tritonai/ecosystem/' + example.logo} unoptimized />
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={example.path} />
                </svg>
              )}
            </span>
            {example.name}
          </button>
        ))}
      </div>
      <figcaption className={styles.caption} aria-live="polite" aria-atomic="true">
        <strong>{current.title}</strong>
        <p>{current.task}</p>
      </figcaption>
    </figure>
  );
}
