import { useEffect } from 'react';

/**
 * Adds a gentle reveal when elements with [data-reveal] enter the viewport.
 * MutationObserver makes the behaviour work for dynamically mounted project cards.
 */
export function useReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      root.classList.remove('motion-ready');
      return;
    }

    root.classList.add('motion-ready');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -7% 0px' },
    );

    const observe = (element: Element) => {
      if (element.matches('[data-reveal]:not(.is-revealed)')) observer.observe(element);
      element.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach((child) => {
        observer.observe(child);
      });
    };

    const container = document.getElementById('root') ?? document.body;
    container.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));

    const mutationObserver = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (node instanceof Element) observe(node);
        }
      }
    });

    mutationObserver.observe(container, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      root.classList.remove('motion-ready');
    };
  }, []);
}
