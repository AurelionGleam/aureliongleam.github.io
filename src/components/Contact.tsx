import { ArrowUpRight, Clock3, Copy, Github, Mail } from 'lucide-react';
import type { Profile } from '../data/content';

const CONTACT_ORBIT_TEXT =
  "LET'S MAKE SOMETHING GLEAM ✦ SAY HELLO ✦ LET'S MAKE SOMETHING GLEAM ✦ SAY HELLO ✦ LET'S MAKE SOMETHING GLEAM ✦ SAY HELLO ✦ ";

interface ContactProps {
  profile: Profile;
  onCopyLink: () => void;
}

export function Contact({ profile, onCopyLink }: ContactProps) {
  return (
    <section id="contact" className="section contact-section" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-panel" data-reveal>
          <div className="contact-art" aria-hidden="true">
            <div className="contact-orbit">
              <svg viewBox="0 0 360 360" focusable="false">
                <defs>
                  <path
                    id="contact-orbit-path"
                    d="M180,180 m-167,0 a167,167 0 1,1 334,0 a167,167 0 1,1 -334,0"
                  />
                </defs>
                <text>
                  <textPath
                    href="#contact-orbit-path"
                    startOffset="0"
                    textLength="1048"
                    lengthAdjust="spacing"
                  >
                    {CONTACT_ORBIT_TEXT}
                  </textPath>
                </text>
              </svg>
            </div>
            <span className="contact-ring contact-ring--one" />
            <span className="contact-ring contact-ring--two" />
            <span className="contact-orb">
              <i />
            </span>
            <span className="contact-spark contact-spark--one">✦</span>
            <span className="contact-spark contact-spark--two">✦</span>
            <span className="contact-spark contact-spark--three">✦</span>
          </div>

          <div className="contact-content">
            <p className="section-eyebrow contact-eyebrow">
              <span className="section-eyebrow-star" aria-hidden="true">
                ✦
              </span>
              04 / Say hello
            </p>
            <h2 id="contact-title" className="contact-title">
              下一束光，
              <br />
              <span className="contact-title-line">
                也许来自<span className="contact-highlight">你的想法</span>。
              </span>
            </h2>
            <p className="contact-copy">
              无论是一个待打磨的产品、一次品牌焕新，还是一场大胆的实验，都欢迎聊聊。让我们从一句「你好」开始。
            </p>

            <div className="contact-actions">
              <a
                className="md-button md-button--filled contact-button ripple-host"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={19} strokeWidth={2} aria-hidden="true" />
                在 GitHub 找到我
                <ArrowUpRight size={18} strokeWidth={2.2} aria-hidden="true" />
                <span className="sr-only">（在新标签页打开）</span>
              </a>

              <button
                type="button"
                className="md-button md-button--tonal contact-button ripple-host"
                onClick={onCopyLink}
              >
                <Copy size={18} strokeWidth={2} aria-hidden="true" />
                复制本页链接
              </button>

              {profile.email ? (
                <a
                  className="md-button md-button--tonal contact-button ripple-host"
                  href={`mailto:${profile.email}`}
                >
                  <Mail size={18} strokeWidth={2} aria-hidden="true" />
                  发封邮件
                </a>
              ) : null}
            </div>

            <p className="contact-note">
              <Clock3 size={15} strokeWidth={2} aria-hidden="true" />
              {profile.replyNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
