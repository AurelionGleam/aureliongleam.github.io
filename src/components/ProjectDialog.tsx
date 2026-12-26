import { useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Route,
  Sparkles,
  Target,
  Workflow,
  X,
} from 'lucide-react';
import type { Project } from '../data/content';
import { ProjectArt } from './ProjectArt';

interface ProjectDialogProps {
  project: Project;
  projects: Project[];
  onClose: () => void;
  onSelect: (id: string) => void;
}

export function ProjectDialog({ project, projects, onClose, onSelect }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const initialProjectId = useRef(project.id);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    if (!dialog.open) dialog.showModal();
    document.documentElement.classList.add('dialog-open');

    return () => {
      if (dialog.open) dialog.close();
      document.documentElement.classList.remove('dialog-open');

      const fallback = document.querySelector<HTMLElement>(
        `[data-project-card="${initialProjectId.current}"]`,
      );
      const focusTarget =
        previouslyFocused && previouslyFocused !== document.body ? previouslyFocused : fallback;
      window.setTimeout(() => {
        if (focusTarget?.isConnected) focusTarget.focus({ preventScroll: true });
      }, 0);
    };
  }, []);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [project.id]);

  const currentIndex = projects.findIndex((item) => item.id === project.id);
  const previousProject = projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      aria-describedby="project-dialog-summary"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="dialog-shell">
        <button
          type="button"
          className="dialog-close icon-btn ripple-host"
          onClick={onClose}
          aria-label="关闭项目详情"
        >
          <X size={22} strokeWidth={2.1} aria-hidden="true" />
        </button>

        <div className="dialog-scroll" ref={scrollRef}>
          <div className="dialog-banner">
            <ProjectArt kind={project.art} />
            {project.concept ? (
              <span className="dialog-banner-flag">概念项目 · Concept</span>
            ) : null}
          </div>

          <div className="dialog-content">
            <div className="dialog-meta">
              <span className="dialog-meta-category">{project.category}</span>
              <span>{project.year}</span>
              <span>
                {project.title} / {project.cn}
              </span>
            </div>

            <h2 id="project-dialog-title" className="dialog-title">
              <span className="dialog-title-en">{project.title}</span>
              <span className="dialog-title-cn">
                {project.cn} · {project.subtitle}
              </span>
            </h2>

            <p id="project-dialog-summary" className="dialog-summary">
              {project.tagline}
            </p>
            <p className="dialog-overview">{project.summary}</p>

            <div className="dialog-case-grid">
              <section className="case-block" aria-labelledby="case-challenge-title">
                <div className="case-block-head">
                  <span className="case-icon">
                    <Target size={18} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <h3 id="case-challenge-title">挑战</h3>
                </div>
                <p>{project.challenge}</p>
              </section>

              <section className="case-block" aria-labelledby="case-approach-title">
                <div className="case-block-head">
                  <span className="case-icon">
                    <Route size={18} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <h3 id="case-approach-title">方法</h3>
                </div>
                <p>{project.approach}</p>
              </section>

              <section className="case-block" aria-labelledby="case-outcome-title">
                <div className="case-block-head">
                  <span className="case-icon">
                    <Sparkles size={18} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <h3 id="case-outcome-title">设计目标</h3>
                </div>
                <p>{project.outcome}</p>
              </section>
            </div>

            <div className="dialog-highlights">
              <h3>
                <Workflow size={19} strokeWidth={1.9} aria-hidden="true" />
                关键设计决策
              </h3>
              <ul>
                {project.highlights.map((highlight) => (
                  <li key={highlight}>
                    <span className="dialog-check" aria-hidden="true">
                      <Check size={14} strokeWidth={2.6} />
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <dl className="dialog-facts">
              <div className="dialog-fact-row">
                <dt>我的角色</dt>
                <dd>
                  {project.roles.map((role) => (
                    <span className="assist-chip" key={role}>
                      {role}
                    </span>
                  ))}
                </dd>
              </div>
              <div className="dialog-fact-row">
                <dt>交付物</dt>
                <dd>
                  {project.deliverables.map((item) => (
                    <span className="assist-chip" key={item}>
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
              <div className="dialog-fact-row">
                <dt>使用工具</dt>
                <dd>
                  {project.tools.map((tool) => (
                    <span className="assist-chip" key={tool}>
                      {tool}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            {project.concept ? (
              <div className="dialog-note">
                <span className="dialog-note-dot" aria-hidden="true" />
                这是一个概念项目：案例中的目标与结果均为设计假设，用于展示思考与表达能力。
              </div>
            ) : null}

            <div className="dialog-footer">
              <button
                type="button"
                className="dialog-nav dialog-nav--prev ripple-host"
                onClick={() => onSelect(previousProject.id)}
                aria-label={`查看上一个项目：${previousProject.title} ${previousProject.cn}`}
              >
                <ArrowLeft size={20} strokeWidth={2} aria-hidden="true" />
                <span>
                  <small>上一项</small>
                  <b>
                    {previousProject.title} · {previousProject.cn}
                  </b>
                </span>
              </button>

              <span className="dialog-counter" aria-label={`第 ${currentIndex + 1} 项，共 ${projects.length} 项`}>
                {String(currentIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
              </span>

              <button
                type="button"
                className="dialog-nav dialog-nav--next ripple-host"
                onClick={() => onSelect(nextProject.id)}
                aria-label={`查看下一个项目：${nextProject.title} ${nextProject.cn}`}
              >
                <span>
                  <small>下一项</small>
                  <b>
                    {nextProject.title} · {nextProject.cn}
                  </b>
                </span>
                <ArrowRight size={20} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
