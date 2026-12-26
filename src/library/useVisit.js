import { useEffect, useRef, useState } from "react";
import { stopIsActive, subscribe } from "./journey";

// Plays a drawing each time the visitor comes to its stop. playing is true while the page is at the
// stop and enough of the drawing is on screen, and begun from then until the visit is over. visit goes
// up once the visitor has left for another stop and the drawing is out of sight, so it can go back to
// its beginning without being seen.
export const useVisit = (stop, { threshold = 0.35 } = {}) => {
  const ref = useRef(null);
  const [visit, setVisit] = useState(0);
  const [begun, setBegun] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    let onScreen = false;
    let inView = false;
    let played = false;

    const update = () => {
      const here = stopIsActive(stop);
      if (here && inView) played = true;
      if (played && !here && !onScreen) {
        played = false;
        setVisit((count) => count + 1);
      }
      setBegun(played);
      setPlaying(here && inView);
    };

    const watcher = new IntersectionObserver(
      (entries) => {
        const { isIntersecting, intersectionRatio } = entries.at(-1);
        onScreen = isIntersecting;
        inView = isIntersecting && intersectionRatio >= threshold;
        update();
      },
      { threshold: [0, threshold] },
    );
    watcher.observe(ref.current);
    const unsubscribe = subscribe(update);
    return () => {
      watcher.disconnect();
      unsubscribe();
    };
  }, [stop, threshold]);

  return [ref, { visit, begun, playing }];
};
