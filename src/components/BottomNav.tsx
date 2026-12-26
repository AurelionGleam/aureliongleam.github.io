import { House, LayoutGrid, Mail, UserRound, Workflow } from 'lucide-react';
import type { SectionId } from '../data/content';
import { navigation } from '../data/navigation';

const icons = {
  home: House,
  work: LayoutGrid,
  about: UserRound,
  process: Workflow,
  contact: Mail,
} satisfies Record<SectionId, typeof House>;

interface BottomNavProps {
  activeSection: SectionId;
}

export function BottomNav({ activeSection }: BottomNavProps) {
  return (
    <nav className="bottom-nav" aria-label="移动端主导航">
      {navigation.map((item) => {
        const Icon = icons[item.id];
        const isActive = activeSection === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`bottom-nav-item ${isActive ? 'is-active' : ''}`}
            aria-current={isActive ? 'location' : undefined}
          >
            <span className="bottom-nav-indicator">
              <Icon size={21} strokeWidth={isActive ? 2.2 : 1.8} aria-hidden="true" />
            </span>
            <span className="bottom-nav-label">{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
