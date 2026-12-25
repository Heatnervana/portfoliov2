import {
  ArrowLeftRight,
  Atom,
  BookOpenText,
  Braces,
  BrainCircuit,
  Cpu,
  Database,
  GitBranch,
  Headset,
  Hexagon,
  Network,
  Plug,
  Terminal,
  Wrench,
} from "lucide-react";
import { aiTools, focusAreas, skills } from "../data/site";
import { usePlayback } from "../library/usePlayback";
import { useSeen } from "../library/useSeen";
import { PlayButton } from "./PlayButton";
import "../toolkit.css";

// A skill that is also one of the AI tools shows its logo instead.
const icons = {
  "MCP & skills": Plug,
  RAG: BookOpenText,
  JavaScript: Braces,
  React: Atom,
  "Node.js": Hexagon,
  "REST APIs": ArrowLeftRight,
  SQL: Database,
  "AI / ML": BrainCircuit,
  Git: GitBranch,
  "IT Support": Headset,
  Networking: Network,
  Linux: Terminal,
  Troubleshooting: Wrench,
};

const SkillIcon = ({ name }) => {
  const tool = aiTools.find((aiTool) => aiTool.name === name);
  if (tool) return <img src={tool.logo} alt="" width="20" height="20" />;
  const Icon = icons[name] ?? Cpu;
  return <Icon size={20} aria-hidden="true" />;
};

const layers = [...new Set(skills.map(({ category }) => category))].map((name) => ({
  name,
  parts: skills.filter(({ category }) => category === name).map((skill) => skill.name),
}));

// Seconds the signal takes from one layer to the next, and from one skill to the next.
const DOWN = 0.3;
const ACROSS = 0.14;

// The skills as a stack of layers, with the systems at the bottom. Each focus area sends a signal
// through the layers and lights the skills it uses. The areas play in turn until one is chosen.
export const SkillStack = () => {
  const { step, mode, run, choose, forward, toggle } = usePlayback(focusAreas.length);
  const [kit, inView] = useSeen({ threshold: 0.25, once: false });
  const [stack, built] = useSeen({ threshold: 0.25 });

  const { uses } = focusAreas[step];
  const reach = layers.map(({ parts }) => parts.findLastIndex((part) => uses.includes(part)));
  const top = reach.findIndex((column) => column >= 0);
  const bottom = reach.findLastIndex((column) => column >= 0);
  // The first signal waits until the layers have landed.
  const start = run === 0 ? 1.1 : 0.15;

  const lit = (on, at) =>
    built && on ? { className: "is-lit", style: { "--at": `${at.toFixed(2)}s` } } : {};
  const trace = (kind, on, at) => {
    const { className = "", style } = lit(on, at);
    return (
      <span className={`trace ${kind} ${className}`} aria-hidden="true">
        <span style={style} />
      </span>
    );
  };

  return (
    <div
      ref={kit}
      className={`kit plays ${inView ? "is-playing" : ""} ${mode === "paused" ? "is-paused" : ""}`}
    >
      <div className="kit-head">
        <div>
          <h3 className="kit-title">What I focus on</h3>
          <p className="muted">Each one lights up the skills it uses.</p>
        </div>
        <PlayButton mode={mode} onClick={toggle} />
      </div>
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
              {i === step && (mode === "playing" || mode === "paused") && (
                <span
                  key={run}
                  className="kit-clock"
                  style={{ "--at": `${start}s` }}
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

      <ul ref={stack} className="layers">
        {layers.map(({ name, parts }, row) => {
          const enter = start + (row - top) * DOWN;
          return (
            <li
              key={name}
              className="layer"
              style={{ "--drop": `${(layers.length - 1 - row) * 0.16}s` }}
            >
              <h3 className="layer-name">{name}</h3>
              {row > 0 &&
                trace("trace-in", row > top && row <= bottom, enter - DOWN * 0.6)}
              {row < layers.length - 1 && trace("trace-out", row >= top && row < bottom, enter)}
              <ul className="layer-parts">
                {parts.map((part, column) => {
                  const at = enter + column * ACROSS;
                  const { className = "", style } = lit(uses.includes(part), at + ACROSS);
                  return (
                    <li key={part}>
                      {trace("trace-across", column <= reach[row], at)}
                      <span className={`part ${className}`} style={style}>
                        <span className="part-icon">
                          <SkillIcon name={part} />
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
