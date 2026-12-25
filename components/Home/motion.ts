export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Runs `draw` once web fonts are ready, then again whenever `element` changes size. */
export function onLayout(element: Element, draw: () => void) {
  let cancelled = false;
  const run = () => {
    if (!cancelled) {
      draw();
    }
  };
  const observer = new ResizeObserver(run);
  observer.observe(element);
  document.fonts?.ready.then(run);
  return () => {
    cancelled = true;
    observer.disconnect();
  };
}

/** Runs `enter` the first time `element` is at least `threshold` in view. */
export function onceInView(element: Element, threshold: number, enter: () => void) {
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        enter();
      }
    },
    { threshold }
  );
  observer.observe(element);
  return () => observer.disconnect();
}
