import { useMemo, useState } from 'react';
import type { CSSProperties, MouseEvent } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { filters, type FilterKey, type Project } from '../data/content';
import { ProjectArt } from './ProjectArt';

interface WorkProps {
  projects: Project[];
  onOpenProject: (id: string) => void;
}

export function Work({ projects, onOpenProject }: WorkProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const visibleProjects = useMemo(
    () =>
      activeFilter === 'all'
        ? projects
        : projects.filter((project) => project.categoryKey === activeFilter),
    [activeFilter, projects],
  );

  const filterLabel = filters.find((filter) => filter.key === activeFilter)?.label ?? '全部';

  const handleOpen = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    onOpenProject(id);
  };

  return (
    <section id="work" className="section work-section" aria-labelledby="work-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <div>
            <p className="section-eyebrow">
              <span className="section-eyebrow-star" aria-hidden="true">
                ✦
              </span>
              01 / Selected work
            </p>
            <h2 id="work-title" className="section-title">
              把复杂，做得
              <br />
              <span className="title-accent">举重若轻</span>。
            </h2>
          </div>
          <p className="section-lead">
            四个概念项目，三种切入视角。从一束灵感的收束、一个习惯的养成，到一杯茶的黄昏与一套系统的秩序——每一个都从真实的问题出发。
          </p>
        </div>

        <div className="work-controls" data-reveal>
          <div className="filter-row" role="group" aria-label="按类别筛选作品">
            {filters.map((filter) => {
              const isActive = activeFilter === filter.key;
              const count =
                filter.key === 'all'
                  ? projects.length
                  : projects.filter((project) => project.categoryKey === filter.key).length;
              return (
                <button
                  key={filter.key}
                  type="button"
                  className={`md-chip ripple-host ${isActive ? 'is-selected' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.key)}
                >
                  <Check
                    className="md-chip-check"
                    size={15}
                    strokeWidth={2.6}
                    aria-hidden="true"
                  />
                  {filter.label}
                  <span className="md-chip-count" aria-hidden="true">
                    {String(count).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="work-count" aria-live="polite" aria-atomic="true">
            {activeFilter === 'all' ? '全部' : filterLabel} · {visibleProjects.length} 个项目
          </p>
        </div>

        <div className="work-grid" key={activeFilter}>
          {visibleProjects.map((project, index) => {
            const projectNumber = projects.findIndex((item) => item.id === project.id) + 1;
            const cardStyle = {
              '--reveal-delay': `${index * 70}ms`,
              '--card-accent': project.accent,
            } as CSSProperties;

            return (
              <a
                key={project.id}
                id={`work-${project.id}`}
                href={`#work-${project.id}`}
                className={`project-card project-card--${project.art}`}
                data-reveal
                data-project-card={project.id}
                aria-haspopup="dialog"
                style={cardStyle}
                onClick={(event) => handleOpen(event, project.id)}
              >
                <span className="sr-only">打开概念项目：</span>{' '}
                <span className="project-media">
                  <ProjectArt kind={project.art} />
                </span>
                {' '}
                <span className="project-body">
                  <span className="project-meta">
                    <span className="project-number">
                      {String(projectNumber).padStart(2, '0')}
                    </span>
                    {' '}
                    <span>{project.category}</span>
                    {' '}
                    <span className="project-meta-dot" aria-hidden="true">
                      ·
                    </span>
                    {' '}
                    <span>{project.year}</span>
                    {project.concept ? (
                      <>
                        {' '}
                        <span className="project-concept">概念项目</span>
                      </>
                    ) : null}
                  </span>

                  <span className="project-heading">
                    <h3 className="project-title">
                      <span className="project-title-en">{project.title}</span>
                      {' '}
                      <span className="project-title-cn">{project.cn}</span>
                    </h3>
                  </span>
                  {' '}
                  <span className="project-subtitle">{project.subtitle}</span>{' '}
                  <span className="project-tagline">{project.tagline}</span>{' '}
                  {project.art === 'morrow' || project.art === 'serein' ? (
                    <>
                      <span className="project-summary">{project.summary}</span>{' '}
                    </>
                  ) : null}
                  <span className="project-footer">
                    <span className="project-role-list" aria-hidden="true">
                      {project.roles.slice(0, 3).map((role) => (
                        <span className="assist-chip" key={role}>
                          {role}
                        </span>
                      ))}
                    </span>
                    <span className="project-arrow" aria-hidden="true">
                      <ArrowUpRight size={22} strokeWidth={2} />
                    </span>
                  </span>
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
