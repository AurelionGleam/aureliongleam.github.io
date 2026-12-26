import { ArrowUpRight, Github, Mail } from 'lucide-react';
import type { Profile } from '../data/content';
import { navigation } from '../data/navigation';
import { Logo } from './Logo';

export function Footer({ profile }: { profile: Profile }) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#top" aria-label="Aurelion Gleam，回到页面顶部">
              <Logo />
            </a>
            <p>
              让好想法，真正发光。
              <br />
              <span>{profile.tagline}</span>
            </p>
          </div>

          <nav className="footer-nav" aria-label="页脚导航">
            <p className="footer-heading">EXPLORE</p>
            <div>
              {navigation.map((item) => (
                <a key={item.id} href={`#${item.id}`}>
                  {item.label}
                </a>
              ))}
            </div>
          </nav>

          <div className="footer-connect">
            <p className="footer-heading">ELSEWHERE</p>
            <div>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <Github size={17} strokeWidth={2} aria-hidden="true" />
                GitHub
                <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                <span className="sr-only">（在新标签页打开）</span>
              </a>
              {profile.email ? (
                <a href={`mailto:${profile.email}`}>
                  <Mail size={17} strokeWidth={2} aria-hidden="true" />
                  邮件
                </a>
              ) : null}
              <a href="#contact">发起合作</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} AurelionGleam</span>
          <span className="footer-credit">Built with care · Material 3 · React · Vite</span>
        </div>
      </div>
    </footer>
  );
}
