import Lenis from "lenis";

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let lenis = null;

export function startSmoothScroll() {
  if (prefersReducedMotion()) return () => {};
  lenis = new Lenis({ lerp: 0.1, autoRaf: true });
  return () => {
    lenis?.destroy();
    lenis = null;
  };
}

export function scrollToY(top) {
  if (lenis) lenis.scrollTo(top, { duration: 0.8, force: true });
  else window.scrollTo(0, top);
}

export function scrollToStop(id) {
  const element = document.getElementById(id);
  if (lenis) {
    // Given an element, Lenis measures from its last known position and lands short
    // if the page has just moved. So measure from where the page really is.
    const top = element.getBoundingClientRect().top + window.scrollY;
    lenis.scrollTo(top, { duration: 1.2, force: true });
  }
  else element.scrollIntoView();
}
