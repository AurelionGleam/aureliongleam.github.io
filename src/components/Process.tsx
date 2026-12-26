import type { CSSProperties } from 'react';
import { Compass, MessagesSquare, PackageCheck, PenTool } from 'lucide-react';
import { processSteps, type ProcessIconKey, type ProcessStep } from '../data/content';

const processIcons = {
  listen: MessagesSquare,
  define: Compass,
  shape: PenTool,
  deliver: PackageCheck,
} satisfies Record<ProcessIconKey, typeof Compass>;

function ProcessCard({ step, index }: { step: ProcessStep; index: number }) {
  const Icon = processIcons[step.icon];
  const style = { '--reveal-delay': `${index * 90}ms` } as CSSProperties;

  return (
    <li className="process-step" data-reveal style={style}>
      <div className="process-step-top">
        <span className="process-number">{String(index + 1).padStart(2, '0')}</span>
        <span className="process-icon" aria-hidden="true">
          <Icon size={24} strokeWidth={1.8} />
        </span>
      </div>
      <p className="process-en">{step.en}</p>
      <h3>{step.title}</h3>
      <p className="process-description">{step.description}</p>
      <span className="process-step-star" aria-hidden="true">
        ✦
      </span>
    </li>
  );
}

export function Process() {
  return (
    <section id="process" className="section process-section" aria-labelledby="process-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <div>
            <p className="section-eyebrow">
              <span className="section-eyebrow-star" aria-hidden="true">
                ✦
              </span>
              03 / How we work
            </p>
            <h2 id="process-title" className="section-title">
              从一个问题，
              <br />
              到<span className="title-accent">一束光</span>。
            </h2>
          </div>
          <p className="section-lead">
            过程透明，节奏可控。与其一次给出一个孤立的答案，不如一起把问题看清楚，再一步步把它打磨成真正可用的体验。
          </p>
        </div>

        <ol className="process-steps">
          {processSteps.map((step, index) => (
            <ProcessCard key={step.title} step={step} index={index} />
          ))}
        </ol>
      </div>
    </section>
  );
}
