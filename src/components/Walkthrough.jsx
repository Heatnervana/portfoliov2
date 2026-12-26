import { usePlayback } from "../library/usePlayback";
import { useVisit } from "../library/useVisit";
import { StepDrawing } from "./StepDrawings";
import "../walkthrough.css";

// How a project works, step by step on a stage. It plays when the project is opened: the trace
// between two steps is the clock, and when it is full, the next step starts. Choosing a step stops
// the clock there, and everything waits while the stage is off screen.
export const Walkthrough = ({ project }) => {
  const { id, steps } = project;
  const last = steps.length - 1;
  const [ref, { visit, playing }] = useVisit("projects");
  const { step, running, run, choose, forward } = usePlayback(steps.length, visit);

  return (
    <div className={`walk plays ${playing ? "is-playing" : ""}`}>
      <h3 className="walk-title">How it works</h3>
      <div ref={ref} className="stage">
        {/* A new key starts the drawing from the beginning. */}
        <div key={run} className="stage-reveal" aria-hidden="true">
          <StepDrawing project={id} title={steps[step].title} />
        </div>
        <span key={`sweep-${run}`} className="stage-sweep" aria-hidden="true" />
        <div className="stage-foot">
          <span>Illustration with made-up data</span>
        </div>
      </div>

      <ol className="walk-steps">
        {steps.map(({ title, detail }, i) => (
          <li key={title} className={i === step ? "is-now" : i < step ? "is-done" : ""}>
            <button
              type="button"
              className="walk-mark"
              aria-label={`Step ${i + 1}: ${title}`}
              aria-current={i === step ? "step" : undefined}
              onClick={() => choose(i)}
            >
              <span>{i + 1}</span>
            </button>
            {i < last && (
              <span className="walk-trace" aria-hidden="true">
                <span
                  key={i === step ? run : "still"}
                  className={i === step && running ? "is-running" : ""}
                  onAnimationEnd={forward}
                />
              </span>
            )}
            <div className="walk-text">
              <h4 className="small-title">{title}</h4>
              <p className="muted mt-1">{detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
};
