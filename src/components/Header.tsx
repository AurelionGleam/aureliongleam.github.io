import { useEffect, useState } from 'react';
import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import { navigation } from '../data/navigation';
import type { SectionId } from '../data/content';
import { Logo } from './Logo';

interface HeaderProps {
  activeSection: SectionId;
  onToggleTheme: () => void;
}

export function Header({ activeSection, onToggleTheme }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollTop = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(scrollTop > 16);
      setProgress(max > 0 ? Math.min(1, Math.max(0, scrollTop / max)) : 0);
    };

    const requestUpdate = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    return () => {
      if (frame !== 0) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a className="brand-link" href="#top" aria-label="Aurelion Gleam，回到页面顶部">
          <Logo />
        </a>

        <nav className="desktop-nav" aria-label="主导航">
          {navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`desktop-nav-link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn theme-toggle ripple-host"
            onClick={onToggleTheme}
            aria-label="切换明暗主题"
            title="切换明暗主题"
          >
            <Moon className="theme-icon theme-icon-moon" size={20} strokeWidth={1.9} aria-hidden="true" />
            <Sun className="theme-icon theme-icon-sun" size={20} strokeWidth={1.9} aria-hidden="true" />
          </button>
          <a className="md-button md-button--filled header-cta ripple-host" href="#contact">
            一起合作
            <ArrowUpRight size={18} strokeWidth={2.2} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="scroll-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
    </header>
  );
}
