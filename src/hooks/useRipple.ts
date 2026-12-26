import { useEffect } from 'react';

/**
 * Material-style state-layer ripple, delegated from one pointerdown listener.
 * Keyboard activations do not create a ripple. Reduced-motion users skip it.
 */
export function useRipple() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;

      const origin = event.target instanceof Element ? event.target : null;
      const host = origin?.closest<HTMLElement>('.ripple-host');
      if (!host || host.hasAttribute('disabled') || host.getAttribute('aria-disabled') === 'true') {
        return;
      }

      const rect = host.getBoundingClientRect();
      const diameter = Math.max(rect.width, rect.height) * 2.1;
      const ink = document.createElement('span');
      ink.className = 'ripple-ink';
      ink.setAttribute('aria-hidden', 'true');
      ink.style.width = `${diameter}px`;
      ink.style.height = `${diameter}px`;
      ink.style.left = `${event.clientX - rect.left - diameter / 2}px`;
      ink.style.top = `${event.clientY - rect.top - diameter / 2}px`;

      host.appendChild(ink);
      window.setTimeout(() => ink.remove(), 620);
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, []);
}
