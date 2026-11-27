let activeSmoother = null;

export function registerSmoother(instance) {
  activeSmoother = instance;
}

export function scrollToElement(target) {
  const element = typeof target === 'string' ? document.querySelector(target) : target;
  if (!element) return;
  if (activeSmoother) {
    activeSmoother.scrollTo(element, true, 'top top');
    return;
  }
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  element.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
}

export function scrollToPosition(position) {
  if (activeSmoother) {
    activeSmoother.scrollTo(position, true);
    return;
  }
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: position, behavior: reduced ? 'auto' : 'smooth' });
}
