import { useEffect, useRef, useState } from "react";

// True from the moment enough of the element has been on screen.
export const useSeen = ({ threshold = 0.35 } = {}) => {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const watcher = new IntersectionObserver(
      (entries) => {
        if (entries.at(-1).intersectionRatio < threshold) return;
        watcher.disconnect();
        setSeen(true);
      },
      { threshold },
    );
    watcher.observe(ref.current);
    return () => watcher.disconnect();
  }, [threshold]);

  return [ref, seen];
};
