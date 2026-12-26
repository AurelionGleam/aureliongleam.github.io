import type { CSSProperties } from 'react';
import { Code2, Compass, Palette, Sparkles } from 'lucide-react';
import type { CapabilityIconKey, Capability, Profile } from '../data/content';
import { capabilities } from '../data/content';

const capabilityIcons = {
  compass: Compass,
  palette: Palette,
  code: Code2,
} satisfies Record<CapabilityIconKey, typeof Compass>;

interface AboutProps {
  profile: Profile;
}

function CapabilityCard({ capability, index }: { capability: Capability; index: number }) {
  const Icon = capabilityIcons[capability.icon];
  const style = { '--reveal-delay': `${80 + index * 80}ms` } as CSSProperties;

  return (
    <article
      className={`capability-card capability-card--${capability.tone}`}
      data-reveal
      style={style}
    >
      <div className="capability-icon" aria-hidden="true">
        <Icon size={27} strokeWidth={1.8} />
      </div>
      <div className="capability-content">
        <div className="capability-meta">
          <span>
            {String(index + 1).padStart(2, '0')} / {capability.en}
          </span>
          <span className="capability-mark" aria-hidden="true">
            ✦
          </span>
        </div>
        <h3>{capability.title}</h3>
        <p>{capability.description}</p>
        <ul className="capability-points" aria-label={`${capability.title}包括`}>
          {capability.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function About({ profile }: AboutProps) {
  return (
    <section id="about" className="section about-section" aria-labelledby="about-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <div>
            <p className="section-eyebrow">
              <span className="section-eyebrow-star" aria-hidden="true">
                ✦
              </span>
              02 / About &amp; expertise
            </p>
            <h2 id="about-title" className="section-title">
              在设计理性与
              <br />
              <span className="title-accent">感性</span>之间。
            </h2>
          </div>
          <p className="section-lead">
            好设计既需要清晰的逻辑，也需要恰到好处的直觉。我把自己当作两者之间的翻译者：把问题翻译成机会，把想法翻译成体验。
          </p>
        </div>

        <div className="about-grid">
          <article className="about-card" data-reveal>
            <span className="about-watermark" aria-hidden="true">
              A
            </span>

            <div className="about-profile-row">
              <div className="about-monogram" aria-hidden="true">
                <span>A</span>
                <Sparkles className="about-monogram-spark" size={22} fill="currentColor" />
              </div>
              <div>
                <p className="about-name">{profile.name}</p>
                <p className="about-role">{profile.role}</p>
                <p className="about-handle">
                  {profile.handle} · {profile.tagline}
                </p>
              </div>
            </div>

            <div className="about-copy">
              {profile.about.map((paragraph, index) => (
                <p key={paragraph} className={index === 0 ? 'about-lead' : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="about-toolkit">
              <p className="mini-label">MY TOOLKIT</p>
              <div className="toolkit-list">
                {profile.toolkit.map((tool) => (
                  <span className="assist-chip" key={tool}>
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="about-signoff" aria-hidden="true">
              <span>保持好奇，</span>
              <span>认真打磨。</span>
            </div>
          </article>

          <div className="capability-list">
            {capabilities.map((capability, index) => (
              <CapabilityCard key={capability.title} capability={capability} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
