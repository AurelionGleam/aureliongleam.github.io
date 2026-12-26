import { useEffect, useState } from 'react';
import type { SectionId } from '../data/content';

/**
 * Tracks which top-level section crosses a reading line at ~38% of the viewport.
 * A scroll listener is used instead of IntersectionObserver so tall/short sections
 * behave consistently and the final section is always reachable at page end.
 */
export function useActiveSection(ids: readonly SectionId[]) {
  const [active, setActive] = useState<SectionId>(ids[0]);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const marker = window.innerHeight * 0.38;
      let next = ids[0];
      let closestTop = Number.NEGATIVE_INFINITY;

      for (const id of ids) {
        const element = document.getElementById(id);
        if (!element) continue;
        const top = element.getBoundingClientRect().top;
        if (top <= marker && top > closestTop) {
          closestTop = top;
          next = id;
        }
      }

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 6;
      if (atBottom) next = ids[ids.length - 1];

      setActive((previous) => (previous === next ? previous : next));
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
  }, [ids]);

  return active;
}
