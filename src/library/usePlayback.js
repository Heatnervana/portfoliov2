import { useState } from "react";

// Steps that play one after another, from the first one on every visit (see useVisit). A clock drawn
// on the page calls forward when a step is over. Choosing a step stops there. run changes whenever a
// step starts, so it can restart a drawing. running is false once nothing comes next by itself.
export const usePlayback = (count, visit) => {
  const last = count - 1;
  const [state, setState] = useState({ step: 0, running: true, run: 0, visit });
  const { step, running, run } = state;

  const goTo = (next, goesOn) =>
    setState((now) => ({ ...now, step: next, running: goesOn, run: now.run + 1 }));

  if (state.visit !== visit) setState({ step: 0, running: true, run: run + 1, visit });

  return {
    step,
    running,
    run,
    choose: (next) => goTo(next, false),
    forward: () => goTo(step + 1, step + 1 < last),
  };
};
