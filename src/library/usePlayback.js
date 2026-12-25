import { useState } from "react";

// Steps that play one after another. A clock drawn on the page calls forward when a step is over.
// Choosing a step stops there. run changes whenever a step starts, so it can restart a drawing.
export const usePlayback = (count) => {
  const last = count - 1;
  const [{ step, mode, run }, setState] = useState({ step: 0, mode: "playing", run: 0 });

  const goTo = (next, nextMode) =>
    setState((state) => ({ step: next, mode: nextMode, run: state.run + 1 }));

  return {
    step,
    mode,
    run,
    choose: (next) => goTo(next, next === last ? "ended" : "stopped"),
    forward: () => goTo(step + 1, step + 1 === last ? "ended" : "playing"),
    toggle: () => {
      if (mode === "ended") goTo(0, "playing");
      else if (mode === "stopped") goTo(step, "playing");
      else setState((state) => ({ ...state, mode: mode === "playing" ? "paused" : "playing" }));
    },
  };
};
