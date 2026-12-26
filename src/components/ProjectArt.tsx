import type { ArtKey } from '../data/content';

function LumaArt() {
  return (
    <div className="project-art art-luma" aria-hidden="true">
      <div className="art-stage art-stage-luma">
        <span className="luma-overline art-overline">LUMA / AI CREATIVE WORKSPACE</span>
        <span className="luma-glow" />

        <span className="luma-window">
          <span className="luma-win-top">
            <span className="win-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="luma-win-title">
              Untitled board <b>/ 灵感画布</b>
            </span>
            <span className="luma-win-badge">✦ 3 个方向</span>
          </span>

          <span className="luma-win-body">
            <span className="luma-side">
              <span className="luma-side-logo">L</span>
              <i className="is-active" />
              <i />
              <i />
              <i />
              <span className="luma-side-avatar" />
            </span>

            <span className="luma-canvas">
              <span className="luma-prompt">为周末咖啡店，找一种「慢下来」的语气…</span>
              <span className="luma-cards">
                <span className="luma-card luma-card--one">
                  <span className="luma-card-icon">✦</span>
                  <span className="luma-card-copy">
                    <b>温暖 · 手作感</b>
                    <small>原木、纸张与不完美</small>
                  </span>
                  <span className="luma-card-check">✓</span>
                </span>
                <span className="luma-card">
                  <span className="luma-card-icon">◐</span>
                  <span className="luma-card-copy">
                    <b>清晨 · 留白</b>
                    <small>让光线成为主角</small>
                  </span>
                </span>
                <span className="luma-card">
                  <span className="luma-card-icon">◇</span>
                  <span className="luma-card-copy">
                    <b>街区 · 日常感</b>
                    <small>像邻居写的明信片</small>
                  </span>
                </span>
              </span>
              <span className="luma-input">
                <span>继续描述你的想法…</span>
                <i>↑</i>
              </span>
            </span>
          </span>
        </span>

        <span className="luma-orb">
          <i />
        </span>
        <span className="luma-spark luma-spark--one">✦</span>
        <span className="luma-spark luma-spark--two">✦</span>
        <span className="luma-float">
          <i />
          灵感已收束成一束光
        </span>
        <span className="luma-footnote">01 / PRODUCT DESIGN · 2026</span>
      </div>
    </div>
  );
}

function MorrowArt() {
  return (
    <div className="project-art art-morrow" aria-hidden="true">
      <div className="art-stage art-stage-morrow">
        <span className="morrow-overline art-overline">MORROW · 向晨习惯</span>
        <span className="morrow-sun" />
        <span className="morrow-hill morrow-hill--back" />
        <span className="morrow-hill morrow-hill--front" />

        <span className="morrow-caption">
          慢一点，
          <br />
          也会到达。
        </span>
        <span className="morrow-caption-en">A GENTLER WAY TO GROW</span>

        <span className="morrow-note">
          <b>弹性连续</b>
          <span>允许暂停，不打断进步</span>
        </span>

        <span className="morrow-phone morrow-phone--back">
          <span className="morrow-phone-top">
            <span>9:41</span>
            <span className="morrow-pill" />
            <span>●●●</span>
          </span>
          <span className="morrow-week-title">这一周，像日出一样</span>
          <span className="morrow-week-sub">不追满分，只看趋势</span>
          <span className="morrow-week-chart">
            <i style={{ height: '34%' }} />
            <i style={{ height: '48%' }} />
            <i style={{ height: '68%' }} />
            <i style={{ height: '52%' }} />
            <i style={{ height: '82%' }} />
            <i style={{ height: '62%' }} />
            <i style={{ height: '46%' }} />
            <span className="morrow-week-days">
              <small>一</small>
              <small>二</small>
              <small>三</small>
              <small>四</small>
              <small>五</small>
              <small>六</small>
              <small>日</small>
            </span>
          </span>
          <span className="morrow-weekly-card">
            <span>本周节奏</span>
            <b>5 / 7 天</b>
            <small>周三 · 暂停一次，也算数</small>
          </span>
        </span>

        <span className="morrow-phone morrow-phone--front">
          <span className="morrow-phone-top">
            <span>9:41</span>
            <span className="morrow-notch" />
            <span>● ▰</span>
          </span>
          <span className="morrow-greeting">早安，今天也慢慢来。</span>
          <span className="morrow-date">12 月 26 日 · 星期六</span>
          <span className="morrow-ring">
            <span className="morrow-ring-inner">
              <b>72%</b>
              <small>今日小目标</small>
            </span>
          </span>
          <span className="morrow-habits">
            <span className="morrow-habit">
              <i className="is-done">✓</i>
              <span>
                <b>晨间散步</b>
                <small>15 分钟</small>
              </span>
            </span>
            <span className="morrow-habit">
              <i className="is-done">✓</i>
              <span>
                <b>喝一杯温水</b>
                <small>起床后</small>
              </span>
            </span>
            <span className="morrow-habit">
              <i />
              <span>
                <b>读 8 页书</b>
                <small>睡前 · 不赶进度</small>
              </span>
            </span>
          </span>
          <span className="morrow-tabbar">
            <i />
            <i className="is-active" />
            <i />
          </span>
        </span>

        <span className="morrow-footnote">02 / MOBILE PRODUCT · 2025</span>
      </div>
    </div>
  );
}

function SereinArt() {
  return (
    <div className="project-art art-serein" aria-hidden="true">
      <div className="art-stage art-stage-serein">
        <span className="serein-lines" />
        <span className="serein-overline art-overline">SEREIN TEA HOUSE · 品牌识别</span>
        <span className="serein-sun" />
        <span className="serein-arch serein-arch--one" />
        <span className="serein-arch serein-arch--two" />

        <span className="serein-poster">
          <span className="serein-cn">晚晴</span>
          <span className="serein-en">SEREIN</span>
          <span className="serein-line">
            用一口茶的时间，
            <br />
            把黄昏还给自己。
          </span>
          <span className="serein-edition">EST. 2025 · 桂花乌龙</span>
        </span>

        <span className="serein-tin">
          <span className="serein-lid" />
          <span className="serein-tin-body">
            <span className="serein-label">
              <i>✦</i>
              <b>晚晴</b>
              <small>桂花乌龙</small>
              <em>SEREIN · NO. 01</em>
            </span>
          </span>
        </span>

        <span className="serein-cup">
          <span className="serein-cup-body" />
          <span className="serein-tea">
            <i />
          </span>
          <span className="serein-saucer" />
        </span>

        <span className="serein-badge">
          暮色限定
          <b>黄昏茶</b>
        </span>
        <span className="serein-seal">S</span>
        <span className="serein-leaf serein-leaf--one" />
        <span className="serein-leaf serein-leaf--two" />
        <span className="serein-leaf serein-leaf--three" />
        <span className="serein-footnote">03 / BRAND EXPERIENCE · 2025</span>
      </div>
    </div>
  );
}

function AtlasArt() {
  return (
    <div className="project-art art-atlas" aria-hidden="true">
      <div className="art-stage art-stage-atlas">
        <span className="atlas-grid" />
        <span className="atlas-overline art-overline">ATLAS / DESIGN SYSTEM</span>
        <span className="atlas-version">v2.4 · 2024</span>

        <span className="atlas-window">
          <span className="atlas-win-top">
            <span className="atlas-brand">
              <i>✦</i> Atlas
            </span>
            <span className="atlas-search">
              搜索组件… <kbd>⌘K</kbd>
            </span>
            <span className="atlas-win-dots">● ● ●</span>
          </span>

          <span className="atlas-win-body">
            <span className="atlas-side">
              <span className="atlas-side-label">FOUNDATIONS</span>
              <i className="is-active">Tokens</i>
              <i>Color</i>
              <i>Type</i>
              <i>Spacing</i>
              <span className="atlas-side-label">COMPONENTS</span>
              <i>Button</i>
              <i>Dialog</i>
              <i>Chip</i>
            </span>

            <span className="atlas-main">
              <span className="atlas-heading">
                <span>
                  <b>星图 · 组件总览</b>
                  <small>让每一次搭建，都有迹可循。</small>
                </span>
                <em>120+ components</em>
              </span>

              <span className="atlas-tokens">
                <span>
                  <i className="token-primary" />
                  primary
                </span>
                <span>
                  <i className="token-surface" />
                  surface
                </span>
                <span>
                  <i className="token-tertiary" />
                  tertiary
                </span>
                <span>
                  <i className="token-outline" />
                  outline
                </span>
              </span>

              <span className="atlas-map">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
                  <line x1="49" y1="55" x2="22" y2="26" />
                  <line x1="49" y1="55" x2="83" y2="24" />
                  <line x1="49" y1="55" x2="77" y2="76" />
                  <line x1="49" y1="55" x2="19" y2="80" />
                  <line x1="49" y1="55" x2="50" y2="20" />
                  <line x1="22" y1="26" x2="50" y2="20" />
                  <line x1="83" y1="24" x2="50" y2="20" />
                  <line x1="77" y1="76" x2="19" y2="80" />
                </svg>
                <span className="atlas-node atlas-node--core">Tokens</span>
                <span className="atlas-node atlas-node--n1">Button</span>
                <span className="atlas-node atlas-node--n2">Dialog</span>
                <span className="atlas-node atlas-node--n3">Chip</span>
                <span className="atlas-node atlas-node--n4">Field</span>
                <span className="atlas-node atlas-node--n5">Card</span>
                <i className="atlas-dot atlas-dot--one" />
                <i className="atlas-dot atlas-dot--two" />
                <i className="atlas-dot atlas-dot--three" />
                <i className="atlas-dot atlas-dot--four" />
              </span>
            </span>
          </span>
        </span>

        <span className="atlas-float">
          <b>120+</b>
          <span>可复用组件</span>
        </span>
        <span className="atlas-spark atlas-spark--one">✦</span>
        <span className="atlas-spark atlas-spark--two">✦</span>
        <span className="atlas-footnote">04 / CREATIVE DEVELOPMENT · 2024</span>
      </div>
    </div>
  );
}

export function ProjectArt({ kind }: { kind: ArtKey }) {
  switch (kind) {
    case 'luma':
      return <LumaArt />;
    case 'morrow':
      return <MorrowArt />;
    case 'serein':
      return <SereinArt />;
    case 'atlas':
      return <AtlasArt />;
  }
}
