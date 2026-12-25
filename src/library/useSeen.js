import { useEffect, useRef, useState } from "react";

// True from the moment enough of the element has been on screen. Drawings wait for it to play.
// With once set to false it turns false again whenever the element leaves the screen.
export const useSeen = ({ threshold = 0.35, once = true } = {}) => {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const watcher = new IntersectionObserver(
      (entries) => {
        const inView = entries.at(-1).intersectionRatio >= threshold;
        if (inView && once) watcher.disconnect();
        setSeen(inView);
      },
      { threshold },
    );
    watcher.observe(ref.current);
    return () => watcher.disconnect();
  }, [threshold, once]);

  return [ref, seen];
};
