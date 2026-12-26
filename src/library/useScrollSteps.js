import { useEffect, useRef } from "react";
import { scrollToY } from "./motion";

// Steps through something that is pinned while the page scrolls. track is the tall element, and its
// first child is what stays in place. Every step gets an equal share of the scrolling. onStep is
// called with the step the page is at. Where the CSS does not pin it, scrolling changes nothing.
const measure = (track, count) => {
  const pinned = track.firstElementChild;
  const length = track.offsetHeight - pinned.offsetHeight;
  if (length <= 0) return null;
  const passed = parseFloat(getComputedStyle(pinned).top) - track.getBoundingClientRect().top;
  const step = Math.min(count - 1, Math.max(0, Math.floor((passed / length) * count)));
  return { length, passed, step };
};

export const useScrollSteps = (count, onStep) => {
  const track = useRef(null);
  // The step a press is taking the page to. The ones it passes on the way are not shown.
  const aim = useRef(null);

  useEffect(() => {
    const update = () => {
      const now = measure(track.current, count);
      if (!now) return;
      if (aim.current !== null && aim.current !== now.step) return;
      aim.current = null;
      onStep(now.step);
    };
    const letGo = () => {
      aim.current = null;
    };
    const hands = ["wheel", "touchstart", "pointerdown", "keydown"];
    const options = { passive: true, capture: true };
    window.addEventListener("scroll", update, { passive: true });
    hands.forEach((name) => window.addEventListener(name, letGo, options));
    return () => {
      window.removeEventListener("scroll", update);
      hands.forEach((name) => window.removeEventListener(name, letGo, options));
    };
  }, [count, onStep]);

  // Scrolls to the middle of a step, and says whether there was anything to scroll.
  const goTo = (step) => {
    const now = measure(track.current, count);
    if (!now) return false;
    const inPlace = now.passed >= 0 && now.passed <= now.length;
    if (inPlace && now.step === step) return true;
    aim.current = step;
    scrollToY(window.scrollY - now.passed + (now.length * (step + 0.5)) / count);
    return true;
  };

  return [track, goTo];
};
