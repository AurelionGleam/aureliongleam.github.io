import type { PointerEvent as ReactPointerEvent } from 'react';
import { ArrowDown, ArrowRight, Code2, PenTool, Sparkles } from 'lucide-react';
import { profile } from '../data/content';

const factIcons = [PenTool, Code2, Sparkles];

const ORBIT_TEXT =
  'PRODUCT DESIGN ✦ CREATIVE DEVELOPMENT ✦ BRAND EXPERIENCE ✦ FRONT-END CRAFT ✦ PRODUCT DESIGN ✦ CREATIVE DEVELOPMENT ✦ BRAND EXPERIENCE ✦ FRONT-END CRAFT ✦ ';

function HeroArtwork() {
  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    event.currentTarget.style.setProperty('--px', Math.max(-1, Math.min(1, x)).toFixed(3));
    event.currentTarget.style.setProperty('--py', Math.max(-1, Math.min(1, y)).toFixed(3));
  };

  const resetPointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty('--px', '0');
    event.currentTarget.style.setProperty('--py', '0');
  };

  return (
    <div className="hero-visual" aria-hidden="true">
      <div
        className="hero-stage"
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
        onPointerCancel={resetPointer}
      >
        <div className="stage-topline">
          <span>GLEAM OBJECT / 001</span>
          <span>MMXXVI</span>
        </div>

        <div className="stage-grid" />
        <div className="stage-glow layer layer--glow" />

        <div className="orbit-wrap layer layer--orbit">
          <svg className="orbit-svg" viewBox="0 0 480 480" focusable="false">
            <defs>
              <path
                id="orbit-path"
                d="M240,240 m-203,0 a203,203 0 1,1 406,0 a203,203 0 1,1 -406,0"
              />
            </defs>
            <text>
              <textPath href="#orbit-path" startOffset="0" textLength="1274" lengthAdjust="spacing">
                {ORBIT_TEXT}
              </textPath>
            </text>
          </svg>
        </div>

        <div className="orb-wrap layer layer--orb">
          <svg className="gleam-object" viewBox="0 0 480 480" role="presentation" focusable="false">
            <defs>
              <radialGradient id="gleam-gold" cx="31%" cy="22%" r="86%">
                <stop offset="0" stopColor="#FFF9E8" />
                <stop offset="0.16" stopColor="#FFE08A" />
                <stop offset="0.36" stopColor="#FFBA57" />
                <stop offset="0.55" stopColor="#F68558" />
                <stop offset="0.74" stopColor="#C44C78" />
                <stop offset="0.9" stopColor="#6C357E" />
                <stop offset="1" stopColor="#2C2147" />
              </radialGradient>
              <radialGradient id="gleam-aqua" cx="28%" cy="20%" r="90%">
                <stop offset="0" stopColor="#E5FFF8" />
                <stop offset="0.3" stopColor="#92E5D8" />
                <stop offset="0.7" stopColor="#3EA8A8" />
                <stop offset="1" stopColor="#185363" />
              </radialGradient>
              <radialGradient id="gleam-peach" cx="30%" cy="18%" r="92%">
                <stop offset="0" stopColor="#FFF4CC" />
                <stop offset="0.34" stopColor="#FFC273" />
                <stop offset="0.68" stopColor="#ED6860" />
                <stop offset="1" stopColor="#7E2E4C" />
              </radialGradient>
              <linearGradient id="gleam-shine" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.72" />
                <stop offset="0.46" stopColor="#FFFFFF" stopOpacity="0.13" />
                <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
              <filter id="gleam-shadow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="17" />
              </filter>
              <filter id="gleam-soft" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="10" />
              </filter>
            </defs>

            <ellipse cx="244" cy="433" rx="152" ry="27" fill="#050302" opacity="0.62" filter="url(#gleam-shadow)" />

            <g transform="translate(-34 34) rotate(-16 240 240)">
              <path
                d="M231 70C316 48 407 102 425 190C445 284 389 377 300 409C210 441 110 402 76 316C42 229 82 127 162 91C184 81 207 79 231 70Z"
                fill="url(#gleam-aqua)"
              />
              <path
                d="M158 138C202 100 269 89 317 112"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.42"
                strokeWidth="6"
                strokeLinecap="round"
                filter="url(#gleam-soft)"
              />
            </g>

            <g transform="translate(38 24) rotate(18 240 240)">
              <path
                d="M249 83C337 70 413 136 423 222C434 312 370 393 281 416C192 439 105 390 78 307C49 219 98 129 176 99C200 90 225 87 249 83Z"
                fill="url(#gleam-peach)"
              />
            </g>

            <g className="orb-main">
              <path
                d="M246 75C333 63 410 128 421 216C433 306 370 391 280 416C191 440 104 390 77 307C48 219 99 128 176 98C199 89 222 80 246 75Z"
                fill="url(#gleam-gold)"
              />

              <path
                d="M329 363C370 334 390 280 386 231C377 276 351 309 304 331C276 345 292 386 329 363Z"
                fill="#311A4B"
                opacity="0.3"
                filter="url(#gleam-soft)"
              />

              <ellipse
                cx="203"
                cy="160"
                rx="92"
                ry="36"
                fill="url(#gleam-shine)"
                transform="rotate(-31 203 160)"
              />
              <path
                d="M131 251C121 211 135 166 169 133"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.52"
                strokeWidth="8"
                strokeLinecap="round"
                filter="url(#gleam-soft)"
              />
              <ellipse
                cx="177"
                cy="112"
                rx="20"
                ry="8"
                fill="#FFFFFF"
                opacity="0.82"
                transform="rotate(-28 177 112)"
              />
              <path
                d="M100 314C114 357 152 392 199 407"
                fill="none"
                stroke="#FFE7A8"
                strokeOpacity="0.42"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </div>

        <span className="stage-star stage-star--one">✦</span>
        <span className="stage-star stage-star--two">✦</span>
        <span className="stage-star stage-star--three">✦</span>

        <div className="stage-bottomline">
          <span>LIQUID GOLD STUDY</span>
          <span className="stage-bottomline-dot" />
          <span>SCROLL TO EXPLORE</span>
        </div>
      </div>

      <div className="float-card float-card--currently">
        <span className="float-card-icon">
          <Sparkles size={18} strokeWidth={2} />
        </span>
        <span className="float-card-copy">
          <span className="float-card-label">Currently exploring</span>
          <span className="float-card-title">AI 产品的温度与信任感</span>
        </span>
      </div>

      <div className="float-card float-card--craft">
        <span className="float-card-code" aria-hidden="true">
          <Code2 size={17} strokeWidth={2} />
        </span>
        <span className="float-card-copy">
          <span className="float-card-label">Design × Code</span>
          <span className="float-card-title">一双手，走完从想法到上线。</span>
        </span>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <span className="eyebrow-pill">
              <span className="status-dot" aria-hidden="true" />
              {profile.availability}
            </span>
          </div>

          <h1 id="hero-title" className="hero-title">
            <span className="hero-title-line">{profile.heroTitle.lead}</span>
            <span className="hero-title-line">
              {profile.heroTitle.prefix}
              <span className="glow-word">
                {profile.heroTitle.highlight}
                <Sparkles className="glow-spark" size={30} strokeWidth={1.8} fill="currentColor" />
              </span>
              {profile.heroTitle.suffix}
            </span>
          </h1>

          <p className="hero-intro">{profile.intro}</p>

          <div className="hero-actions">
            <a className="md-button md-button--filled ripple-host" href="#work">
              查看精选作品
              <ArrowDown size={19} strokeWidth={2.2} aria-hidden="true" />
            </a>
            <a className="md-button md-button--outlined ripple-host" href="#about">
              认识我
              <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>

          <ul className="hero-facts" aria-label="我的工作方式">
            {profile.facts.map((fact, index) => {
              const Icon = factIcons[index % factIcons.length];
              return (
                <li key={fact} className="hero-fact">
                  <Icon size={15} strokeWidth={2} aria-hidden="true" />
                  <span>{fact}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="hero-visual-wrap">
          <HeroArtwork />
        </div>
      </div>
    </section>
  );
}
