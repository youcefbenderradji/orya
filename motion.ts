import { useEffect, type RefObject } from 'react';

export function useEditorialMotion(root: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const surface = root.current;
    if (!surface) return;

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let cancelled = false;
    let dispose: (() => void) | undefined;

    const boot = () => {
      if (cancelled || preference.matches) return;
      void import('./motion-engine').then(({ setupEditorialMotion }) => {
        if (!cancelled && !preference.matches) dispose = setupEditorialMotion(surface);
      }).catch(() => {
        // The page and its CSS transitions remain usable if the optional chunk fails.
      });
    };
    const timer = window.setTimeout(boot, 250);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      dispose?.();
    };
  }, [root]);
}