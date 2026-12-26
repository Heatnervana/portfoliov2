import { focusAreas, skills } from "../data/site";
import { usePlayback } from "../library/usePlayback";
import { useVisit } from "../library/useVisit";
import "../toolkit.css";

const layers = [...new Set(skills.map(({ category }) => category))].map((name) => ({
  name,
  parts: skills.filter(({ category }) => category === name),
}));

// Seconds the signal takes from one layer to the next, and from one skill to the next.
const DOWN = 0.3;
const ACROSS = 0.14;
const START = 0.15;

// The skills as a stack of layers, with the systems at the bottom. Choosing a focus area sends a
// signal through the layers and lights the skills it uses. On every visit the areas take turns.
export const SkillStack = () => {
  const [kit, { visit, begun, playing }] = useVisit("skills", { threshold: 0.25 });
  const { step, running, run, choose, forward } = usePlayback(focusAreas.length, visit);

  // Nothing is lit until the visitor is here to see the signal come through.
  const uses = begun ? focusAreas[step].uses : [];
  const reach = layers.map(({ parts }) => parts.findLastIndex((part) => uses.includes(part.name)));
  const top = reach.findIndex((column) => column >= 0);
  const bottom = reach.findLastIndex((column) => column >= 0);

  const lit = (on, at) =>
    on ? { className: "is-lit", style: { "--at": `${at.toFixed(2)}s` } } : {};
  const trace = (kind, on, at) => {
    const { className = "", style } = lit(on, at);
    return (
      <span className={`trace ${kind} ${className}`} aria-hidden="true">
        <span style={style} />
      </span>
    );
  };

  return (
    <div ref={kit} className={`kit plays ${playing ? "is-playing" : ""}`}>
      <h3 className="kit-title">What I focus on</h3>
      <p className="muted">Each one lights up the skills it uses.</p>
      <ul className="kit-focus">
        {focusAreas.map((area, i) => (
          <li key={area.name}>
            <button
              type="button"
              aria-pressed={i === step}
              aria-describedby={`focus-${i}`}
              onClick={() => choose(i)}
            >
              {area.name}
              {i === step && running && (
                <span
                  key={run}
                  className="kit-clock"
                  style={{ "--at": `${START}s` }}
                  onAnimationEnd={forward}
                />
              )}
            </button>
            <span id={`focus-${i}`} hidden>
              Uses {area.uses.join(", ")}
            </span>
          </li>
        ))}
      </ul>

      <ul className="layers">
        {layers.map(({ name, parts }, row) => {
          const enter = START + (row - top) * DOWN;
          return (
            <li key={name} className="layer">
              <h3 className="layer-name">{name}</h3>
              {row > 0 &&
                trace("trace-in", row > top && row <= bottom, enter - DOWN * 0.6)}
              {row < layers.length - 1 && trace("trace-out", row >= top && row < bottom, enter)}
              <ul className="layer-parts">
                {parts.map(({ name: part, logo }, column) => {
                  const at = enter + column * ACROSS;
                  const { className = "", style } = lit(uses.includes(part), at + ACROSS);
                  return (
                    <li key={part}>
                      {trace("trace-across", column <= reach[row], at)}
                      <span className={`part ${className}`} style={style}>
                        <span className="part-icon">
                          <img src={logo} alt="" width="20" height="20" />
                        </span>
                        {part}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
